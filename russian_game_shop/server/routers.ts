import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import * as db from "./db";
import { createNAPSClient } from "./naps-payment";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { ENV } from "./_core/env";

// Admin-only procedure
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    
    register: publicProcedure
      .input(z.object({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Invalid email address"),
        password: z.string().min(6, "Password must be at least 6 characters"),
      }))
      .mutation(async ({ input }) => {
        // Check if user already exists
        const existingUser = await db.getUserByEmail(input.email);
        if (existingUser) {
          throw new TRPCError({ 
            code: 'CONFLICT', 
            message: 'User with this email already exists' 
          });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(input.password, 10);

        // Create user
        const user = await db.createUser({
          name: input.name,
          email: input.email,
          password: hashedPassword,
          loginMethod: 'email',
        });

        return { success: true, userId: user.id };
      }),
    
    login: publicProcedure
      .input(z.object({
        email: z.string().email("Invalid email address"),
        password: z.string().min(1, "Password is required"),
      }))
      .mutation(async ({ input, ctx }) => {
        // Find user by email
        const user = await db.getUserByEmail(input.email);
        if (!user || !user.password) {
          throw new TRPCError({ 
            code: 'UNAUTHORIZED', 
            message: 'Invalid email or password' 
          });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(input.password, user.password);
        if (!isValidPassword) {
          throw new TRPCError({ 
            code: 'UNAUTHORIZED', 
            message: 'Invalid email or password' 
          });
        }

        // Update last signed in
        await db.updateUserLastSignedIn(user.id);

        // Create JWT token
        const token = jwt.sign(
          { userId: user.id, email: user.email },
          ENV.jwtSecret,
          { expiresIn: '7d' }
        );

        // Set cookie
        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, token, cookieOptions);

        return { 
          success: true, 
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          }
        };
      }),
    
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Category routes
  categories: router({
    list: publicProcedure.query(async () => {
      return await db.getAllCategories();
    }),
    
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return await db.getCategoryBySlug(input.slug);
      }),
    
    create: adminProcedure
      .input(z.object({
        nameRu: z.string(),
        nameEn: z.string(),
        slug: z.string(),
        description: z.string().optional(),
        icon: z.string().optional(),
        displayOrder: z.number().default(0),
      }))
      .mutation(async ({ input }) => {
        return await db.createCategory(input);
      }),
    
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        nameRu: z.string().optional(),
        nameEn: z.string().optional(),
        slug: z.string().optional(),
        description: z.string().optional(),
        icon: z.string().optional(),
        displayOrder: z.number().optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        await db.updateCategory(id, updates);
        return { success: true };
      }),
    
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteCategory(input.id);
        return { success: true };
      }),
  }),

  // Product routes
  products: router({
    list: publicProcedure
      .input(z.object({
        categoryId: z.number().optional(),
        isFeatured: z.boolean().optional(),
      }).optional())
      .query(async ({ input }) => {
        return await db.getAllProducts(input);
      }),
    
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return await db.getProductBySlug(input.slug);
      }),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getProductById(input.id);
      }),
    
    create: adminProcedure
      .input(z.object({
        categoryId: z.number(),
        nameRu: z.string(),
        nameEn: z.string(),
        slug: z.string(),
        descriptionRu: z.string().optional(),
        descriptionEn: z.string().optional(),
        priceKopecks: z.number(),
        originalPriceKopecks: z.number().optional(),
        imageUrl: z.string().optional(),
        thumbnailUrl: z.string().optional(),
        characteristicsRu: z.string().optional(),
        characteristicsEn: z.string().optional(),
        deliveryMethod: z.enum(["instant", "email", "manual"]).default("instant"),
        deliveryTimeMinutes: z.number().default(5),
        stock: z.number().default(0),
        isFeatured: z.boolean().default(false),
        displayOrder: z.number().default(0),
      }))
      .mutation(async ({ input }) => {
        return await db.createProduct(input);
      }),
    
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        categoryId: z.number().optional(),
        nameRu: z.string().optional(),
        nameEn: z.string().optional(),
        slug: z.string().optional(),
        descriptionRu: z.string().optional(),
        descriptionEn: z.string().optional(),
        priceKopecks: z.number().optional(),
        originalPriceKopecks: z.number().optional(),
        imageUrl: z.string().optional(),
        thumbnailUrl: z.string().optional(),
        characteristicsRu: z.string().optional(),
        characteristicsEn: z.string().optional(),
        deliveryMethod: z.enum(["instant", "email", "manual"]).optional(),
        deliveryTimeMinutes: z.number().optional(),
        stock: z.number().optional(),
        isActive: z.boolean().optional(),
        isFeatured: z.boolean().optional(),
        displayOrder: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        await db.updateProduct(id, updates);
        return { success: true };
      }),
    
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteProduct(input.id);
        return { success: true };
      }),
  }),

  // Cart routes
  cart: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return await db.getCartItems(ctx.user.id);
    }),
    
    add: protectedProcedure
      .input(z.object({
        productId: z.number(),
        quantity: z.number().min(1).default(1),
      }))
      .mutation(async ({ input, ctx }) => {
        // Verify product exists and is available
        const product = await db.getProductById(input.productId);
        if (!product) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Product not found' });
        }
        if (!product.isActive) {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Product is not available' });
        }
        if (product.stock < input.quantity) {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Insufficient stock' });
        }
        
        const cartItemId = await db.addToCart(ctx.user.id, input.productId, input.quantity);
        return { success: true, cartItemId };
      }),
    
    updateQuantity: protectedProcedure
      .input(z.object({
        id: z.number(),
        quantity: z.number().min(0),
      }))
      .mutation(async ({ input, ctx }) => {
        await db.updateCartItemQuantity(input.id, ctx.user.id, input.quantity);
        return { success: true };
      }),
    
    remove: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        await db.removeFromCart(input.id, ctx.user.id);
        return { success: true };
      }),
    
    clear: protectedProcedure
      .mutation(async ({ ctx }) => {
        await db.clearCart(ctx.user.id);
        return { success: true };
      }),
  }),

  // Payment routes
  payment: router({
    createPaymentLink: protectedProcedure
      .input(z.object({
        orderId: z.number(),
      }))
      .mutation(async ({ input, ctx }) => {
        const order = await db.getOrderById(input.orderId);
        if (!order) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Order not found' });
        }
        
        // Verify order belongs to user
        if (order.userId !== ctx.user.id) {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Access denied' });
        }
        
        // Get order items
        const items = await db.getOrderItems(order.id);
        if (!items || items.length === 0) {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Order has no items' });
        }
        
        // Create NAPS payment link
        const napsClient = createNAPSClient();
        const amount = (order.totalKopecks / 100).toFixed(2);
        
        // Get first product for display
        const firstItem = items[0];
        const productName = firstItem.productNameRu || firstItem.productNameEn || 'Game Service';
        
        const result = await napsClient.createPaymentLink({
          amount,
          currency: '643', // RUB
          country: '643',  // Russia
          product_info: {
            product_id: String(order.id),
            product_name: productName,
            product_desc: `Order ${order.orderNumber}`,
            product_num: String(items.length),
            product_price: amount,
            ip: ctx.req.ip || '127.0.0.1',
            user_agent: ctx.req.headers['user-agent'] || 'Unknown',
            web_site: process.env.VITE_APP_TITLE || 'GameVault',
          },
          redirect_url: `${process.env.VITE_FRONTEND_URL || 'http://localhost:3000'}/orders/${order.id}`,
          notify_url: `${process.env.VITE_FRONTEND_URL || 'http://localhost:3000'}/api/payment/callback`,
          email: order.customerEmail,
          first_name: order.customerName?.split(' ')[0],
          last_name: order.customerName?.split(' ').slice(1).join(' '),
        });
        
        if (result.success && result.paymentUrl) {
          // Update order with payment info
          await db.updateOrder(order.id, {
            paymentMethod: 'naps',
            paymentId: result.orderId,
          });
          
          return {
            success: true,
            paymentUrl: result.paymentUrl,
            orderId: result.orderId,
          };
        } else {
          throw new TRPCError({ 
            code: 'INTERNAL_SERVER_ERROR', 
            message: result.message || 'Failed to create payment link' 
          });
        }
      }),
    
    // Payment callback handler (will be called by NAPS)
    handleCallback: publicProcedure
      .input(z.any())
      .mutation(async ({ input }) => {
        const napsClient = createNAPSClient();
        const result = napsClient.handleCallback(input);
        
        if (result.success && result.orderId) {
          // Find order by payment ID
          const order = await db.getOrderByPaymentId(result.orderId);
          if (order) {
            // Update order status based on payment status
            const status = result.status === '1' ? 'completed' : 
                          result.status === '2' ? 'cancelled' : 'pending';
            
            await db.updateOrder(order.id, { status });
            
            return { success: true, status };
          }
        }
        
        return { success: false, message: result.message };
      }),
  }),

  // Order routes
  orders: router({
    create: protectedProcedure
      .input(z.object({
        items: z.array(z.object({
          productId: z.number(),
          quantity: z.number().min(1),
        })),
        customerEmail: z.string().email(),
        customerName: z.string().optional(),
        customerNote: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        // Generate order number
        const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        
        // Calculate total
        let totalKopecks = 0;
        const orderItemsData = [];
        
        for (const item of input.items) {
          const product = await db.getProductById(item.productId);
          if (!product) {
            throw new TRPCError({ code: 'NOT_FOUND', message: `Product ${item.productId} not found` });
          }
          if (!product.isActive) {
            throw new TRPCError({ code: 'BAD_REQUEST', message: `Product ${product.nameRu} is not available` });
          }
          if (product.stock < item.quantity) {
            throw new TRPCError({ code: 'BAD_REQUEST', message: `Insufficient stock for ${product.nameRu}` });
          }
          
          const itemTotal = product.priceKopecks * item.quantity;
          totalKopecks += itemTotal;
          
          orderItemsData.push({
            productId: product.id,
            productNameRu: product.nameRu,
            productNameEn: product.nameEn,
            quantity: item.quantity,
            priceKopecks: product.priceKopecks,
            totalKopecks: itemTotal,
          });
        }
        
        // Create order
        const orderResult = await db.createOrder({
          userId: ctx.user.id,
          orderNumber,
          status: 'pending',
          totalKopecks,
          customerEmail: input.customerEmail,
          customerName: input.customerName,
          customerNote: input.customerNote,
        });
        
        const orderId = Number((orderResult as any).insertId);
        
        // Create order items
        for (const itemData of orderItemsData) {
          await db.createOrderItem({
            orderId,
            ...itemData,
          });
        }
        
        return {
          orderId,
          orderNumber,
          totalKopecks,
        };
      }),
    
    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input, ctx }) => {
        const order = await db.getOrderById(input.id);
        if (!order) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Order not found' });
        }
        
        // Users can only see their own orders, admins can see all
        if (ctx.user.role !== 'admin' && order.userId !== ctx.user.id) {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Access denied' });
        }
        
        const items = await db.getOrderItems(order.id);
        
        return {
          ...order,
          items,
        };
      }),
    
    getByNumber: protectedProcedure
      .input(z.object({ orderNumber: z.string() }))
      .query(async ({ input, ctx }) => {
        const order = await db.getOrderByNumber(input.orderNumber);
        if (!order) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Order not found' });
        }
        
        if (ctx.user.role !== 'admin' && order.userId !== ctx.user.id) {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Access denied' });
        }
        
        const items = await db.getOrderItems(order.id);
        
        return {
          ...order,
          items,
        };
      }),
    
    myOrders: protectedProcedure.query(async ({ ctx }) => {
      return await db.getUserOrders(ctx.user.id);
    }),
    
    allOrders: adminProcedure.query(async () => {
      return await db.getAllOrders();
    }),
    
    updateStatus: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(["pending", "paid", "processing", "completed", "cancelled", "refunded"]),
        adminNote: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        await db.updateOrder(id, updates);
        return { success: true };
      }),
  }),

  // Payment routes
  payments: router({
    create: protectedProcedure
      .input(z.object({
        orderId: z.number(),
        paymentSystem: z.enum(['yookassa', 'robokassa', 'cloudpayments']),
      }))
      .mutation(async ({ input, ctx }) => {
        const order = await db.getOrderById(input.orderId);
        if (!order) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Order not found' });
        }
        
        if (order.userId !== ctx.user.id && ctx.user.role !== 'admin') {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Access denied' });
        }
        
        if (order.status !== 'pending') {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Order already paid or cancelled' });
        }
        
        // Get payment system
        const { getPaymentSystem } = await import('./payment-systems');
        const paymentSystem = getPaymentSystem(input.paymentSystem);
        
        // Create payment
        const items = await db.getOrderItems(order.id);
        const description = items.map(item => item.productNameRu).join(', ');
        
        const paymentResult = await paymentSystem.createPayment({
          orderId: order.id,
          orderNumber: order.orderNumber,
          amountKopecks: order.totalKopecks,
          currency: order.currency,
          customerEmail: order.customerEmail,
          customerName: order.customerName || undefined,
          description,
          returnUrl: `${process.env.VITE_APP_URL || 'http://localhost:3000'}/order/${order.orderNumber}`,
        });
        
        if (!paymentResult.success) {
          throw new TRPCError({ 
            code: 'INTERNAL_SERVER_ERROR', 
            message: paymentResult.error || 'Payment creation failed' 
          });
        }
        
        // Save payment record
        await db.createPayment({
          orderId: input.orderId,
          paymentSystem: input.paymentSystem,
          transactionId: paymentResult.transactionId!,
          amountKopecks: order.totalKopecks,
          status: 'pending',
        });
        
        return {
          transactionId: paymentResult.transactionId,
          paymentUrl: paymentResult.paymentUrl,
        };
      }),
    
    getByOrder: protectedProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ input, ctx }) => {
        const order = await db.getOrderById(input.orderId);
        if (!order) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Order not found' });
        }
        
        if (order.userId !== ctx.user.id && ctx.user.role !== 'admin') {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Access denied' });
        }
        
        return await db.getOrderPayments(input.orderId);
      }),
  }),
});

export type AppRouter = typeof appRouter;
