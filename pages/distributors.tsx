import Seo from '@/components/Seo';
import EmailForm, { Field } from '@/components/EmailForm';
import styles from '@/styles/Distributors.module.css';
import formStyles from '@/styles/Form.module.css';

const benefits = [
    ['Без прекупвачи:', 'Получавате продуктите на Grupa INCO от първа ръка, което гарантира най-високия възможен марж за Вашия бизнес.'],
    ['Европейски сертификати:', 'Висококачествена полска битова химия, отговаряща на всички стандарти на ЕС.'],
    ['Ексклузивност по региони:', 'Предлагаме възможност за защитена търговска територия за сериозни партньори.'],
    ['Маркетингова подкрепа:', 'Като официален представител, ние инвестираме в налагането на марката на национално ниво.'],
];

const partnerTypes = [
    'Регионални дистрибуторски бази',
    'Търговци на едро (B2B)',
    'Снабдители на ХоРеКа и почистващи фирми',
    'Локални вериги супермаркети',
];

export default function Distributors() {
    return (
        <>
            <Seo
                title="Станете дистрибутор на Grupa INCO | Bitova-Himia.com"
                description="Работете директно с ексклузивния вносител на Grupa INCO за България. Отлични маржове, гарантиран произход и защита на територия."
                path="/distributors"
            />

            <div className={styles.container}>
                <header className={styles.header}>
                    <h1 className={styles.title}>Станете част от мрежата на Grupa INCO в България</h1>
                    <p className={styles.subtitle}>
                        Агро Експорт-Импорт ООД е <strong>ексклузивен вносител</strong>. Работейки с нас, Вие работите директно с производителя.
                    </p>
                </header>

                <section className={styles.content}>
                    <div className={styles.benefits}>
                        <h2>Защо да станете наш партньор?</h2>
                        <ul className={styles.list}>
                            {benefits.map(([title, text]) => (
                                <li key={title}><strong>{title}</strong> {text}</li>
                            ))}
                        </ul>

                        <h2>Подходящо партньорство за:</h2>
                        <ul className={styles.list}>
                            {partnerTypes.map((t) => <li key={t}>{t}</li>)}
                        </ul>
                    </div>

                    <div className={formStyles.formWrapper}>
                        <h2>B2B Форма за партньорство</h2>
                        <p className={formStyles.formNote}>
                            Заявете желание за дистрибуция и ще Ви изпратим пълна ценова листа на едро за продуктите на Grupa INCO.
                        </p>

                        <EmailForm formType="ЗАЯВКА ЗА ДИСТРИБУТОР НА GRUPA INCO" submitLabel="Заявете цени на едро">
                            <Field name="company" label="Име на фирмата" required maxLength={150} />
                            <Field name="user_name" label="Лице за контакт" required maxLength={100} />
                            <Field name="user_phone" label="Телефон" type="tel" required pattern="^\+?[0-9\s\-\(\)]{5,20}$" title="Моля, въведете валиден телефонен номер" />
                            <Field name="user_email" label="Email" type="email" required maxLength={100} />
                            <Field name="region" label="Регион на дейност" maxLength={100} />
                        </EmailForm>
                    </div>
                </section>
            </div>
        </>
    );
}
