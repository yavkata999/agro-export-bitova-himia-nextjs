import Link from 'next/link';
import Seo from '@/components/Seo';
import EmailForm, { Field } from '@/components/EmailForm';
import { site } from '@/config/site';
import styles from '@/styles/Contact.module.css';
import formStyles from '@/styles/Form.module.css';
import page from '@/styles/Page.module.css';

export default function Contact() {
    const { company } = site;
    return (
        <>
            <Seo
                title="Контакти | Официален вносител на Grupa INCO | Bitova-Himia"
                description="Свържете се с Bitova-Himia.com (Агро Експорт-Импорт ООД) - официален вносител и дистрибутор на продуктите на Grupa INCO за България."
                path="/contact"
            />
            <div className={styles.container}>
                <h1 className={styles.title}>Свържете се с нас</h1>
                <p className={styles.subtitle}>Имате въпроси относно продуктите на Grupa INCO? Нашият екип е на Ваше разположение.</p>

                <div className={styles.grid}>
                    <div className={styles.infoColumn}>
                        <div className={styles.infoCard}>
                            <h2>Офис и Данни за фактура</h2>
                            <p><strong>{company.legalName}</strong></p>
                            <p>ЕИК: {company.eik}</p>
                            <p>{company.registeredAddress}</p>
                        </div>
                        <div className={styles.infoCard}>
                            <h2>Адрес за кореспонденция</h2>
                            <p>{company.postalAddress}</p>
                            <p><strong>Телефон:</strong> <a href={`tel:${company.phoneE164}`}>{company.phone}</a></p>
                            <p><strong>Email:</strong> <a href={`mailto:${company.email}`}>{company.email}</a></p>
                        </div>
                    </div>

                    <div className={formStyles.formWrapper}>
                        <h2>Форма за общи запитвания</h2>
                        <p className={formStyles.formNote}>
                            Използвайте тази форма за въпроси относно продукти, наличности или обща информация за крайни клиенти.
                            Ако сте търговец, моля, използвайте <Link href="/distributors" className={page.inlineLink}>B2B формата за дистрибутори</Link>.
                        </p>

                        <EmailForm formType="ОБЩО ЗАПИТВАНЕ ОТ КЛИЕНТ" submitLabel="Изпрати запитване">
                            <Field name="user_name" label="Име" required minLength={2} maxLength={100} pattern="^[\p{L}\s\.\-]+$" title="Моля, въведете валидно име" />
                            <Field name="user_email" label="Email" type="email" required maxLength={100} />
                            <Field name="user_phone" label="Телефон" type="tel" pattern="^\+?[0-9\s\-\(\)]{5,20}$" title="Моля, въведете валиден телефонен номер" />
                            <Field name="message" label="Съобщение" multiline rows={5} required minLength={10} maxLength={1000} />
                        </EmailForm>
                    </div>
                </div>
            </div>
        </>
    );
}
