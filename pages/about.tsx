import Seo from '@/components/Seo';
import { site } from '@/config/site';
import page from '@/styles/Page.module.css';

export default function About() {
    return (
        <>
            <Seo
                title="За нас | Официален вносител на Grupa INCO | Bitova-Himia"
                description="Агро Експорт-Импорт ООД е ексклузивен дистрибутор на продуктите на Grupa INCO (Полша) за територията на България."
                path="/about"
            />
            <div className={page.page}>
                <h1 className={page.title}>За Bitova-Himia.com</h1>
                <div className={page.prose}>
                    <p>
                        Платформата <strong>Bitova-Himia.com</strong> е създадена и се управлява от <strong>{site.company.legalName}</strong> –
                        компания с дългогодишен опит и утвърдени позиции на българския пазар (повече за нас на{' '}
                        <a href={site.company.aboutUrl} target="_blank" rel="noopener noreferrer">agro-export.com</a>).
                    </p>
                    <p>
                        С гордост обявяваме, че сме <strong>изключителен (ексклузивен) представител и официален вносител</strong> на полския химически гигант <strong>Grupa INCO</strong> за територията на Република България.
                        Grupa INCO е водещ европейски производител с десетилетия история, известен със своите безкомпромисни стандарти за качество и иновации в сферата на битовата химия.
                    </p>
                    <h2>Нашата мисия</h2>
                    <p>
                        Целта на Bitova-Himia.com е да наложи продуктите на Grupa INCO на българския пазар, като предостави на родните потребители и бизнеси достъп до европейско качество на конкурентни цени.
                        Ние скъсяваме веригата на доставки – от завода в Полша, директно до Вашия търговски обект.
                    </p>
                    <p>
                        Като единствен официален партньор на марката, ние търсим да изградим стабилна и дългосрочна мрежа от <strong>регионални дистрибутори и търговски партньори</strong> в цялата страна.
                    </p>
                </div>
            </div>
        </>
    );
}
