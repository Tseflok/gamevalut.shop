import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Mail, Phone, FileText } from "lucide-react";

export default function Legal() {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 neon-text-primary">Реквизиты компании</h1>
        
        <Card className="gradient-border mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-6 h-6 text-primary" />
              Информация о юридическом лице
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">Полное наименование</h3>
              <p className="text-muted-foreground">PERENNIALGRACE TRADING LIMITED</p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">Юридический адрес</h3>
              <p className="text-muted-foreground">
                FLAT 2304, 23/F, HO KING, COMMERCIAL CENTRE, 2-16 FA YUEN STREET, MONG KOK, HONG KONG
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Регистрационный номер налогоплательщика (ИНН)
              </h3>
              <p className="text-muted-foreground font-mono">7 7 5 0 0 2 3 1 - 0 0 0 - 1 2 - 2 0 - 8</p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                Контактный телефон
              </h3>
              <p className="text-muted-foreground">
                <a href="tel:+85267225983" className="hover:text-primary transition-colors">
                  +852 67225983
                </a>
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                Электронная почта
              </h3>
              <p className="text-muted-foreground">
                <a href="mailto:binbin6785023@gmail.com" className="hover:text-primary transition-colors">
                  binbin6785023@gmail.com
                </a>
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="gradient-border">
          <CardHeader>
            <CardTitle>О компании</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              PERENNIALGRACE TRADING LIMITED — надежный поставщик цифровых игровых услуг, 
              специализирующийся на продаже игровых карт, пополнении игровых счетов и 
              предоставлении других виртуальных услуг для геймеров.
            </p>
            <p>
              Мы работаем в соответствии с законодательством Российской Федерации и 
              международными стандартами электронной коммерции, обеспечивая безопасность 
              и конфиденциальность данных наших клиентов.
            </p>
            <p>
              Все платежи обрабатываются через проверенные платежные системы, 
              лицензированные для работы в России: ЮKassa, Robokassa и CloudPayments.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
