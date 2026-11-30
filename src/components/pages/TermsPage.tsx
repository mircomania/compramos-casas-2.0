import { Link } from 'react-router-dom';

import IconEscudoCheck from '../../assets/images/icons/escudo-check';
import styles from '../../styles/modules/secondaryPage.module.css';
import { privacyNoticePath } from '../../utils/privacyNotice';
import { siteOrigin } from '../../utils/siteSeo';
import { TitleSEO } from '../../utils/TitleSEO';

const lastUpdated = '2026-11-30';

const sections = [
    {
        id: 'objeto',
        title: 'Objeto',
        content: (
            <p>
                Los presentes términos y condiciones regulan el uso del sitio web <Link to="/">{siteOrigin}/</Link>, en adelante el “Sitio”, así como las solicitudes de información y evaluación de inmuebles realizadas a través de sus formularios. Para efectos de este documento, “Compramos Casas” identifica comercialmente al Sitio y sus servicios.
            </p>
        ),
    },
    {
        id: 'aceptacion',
        title: 'Aceptación',
        content: (
            <p>
                Al aceptar estos términos mediante los mecanismos habilitados en el Sitio, el usuario manifiesta haberlos
                leído y comprendido. El envío de una solicitud no constituye una compraventa, una promesa de venta, un
                contrato de exclusividad ni una autorización para disponer de un inmueble.
            </p>
        ),
    },
    {
        id: 'alcance-de-los-servicios',
        title: 'Alcance de los servicios',
        content: (
            <p>
                El Sitio permite solicitar información y presentar inmuebles para evaluar una posible operación de compra.
                Podrán evaluarse propiedades hipotecadas, abandonadas, vandalizadas, ocupadas por terceros, con adeudos o
                en otras condiciones. La recepción de una solicitud no garantiza la presentación de una oferta ni la compra
                del inmueble. Cada caso estará sujeto a la revisión de su ubicación, características y situación jurídica,
                física y financiera.
            </p>
        ),
    },
    {
        id: 'requisitos-del-usuario',
        title: 'Requisitos del usuario',
        content: (
            <p>
                Para solicitar una evaluación, el usuario deberá ser mayor de edad y contar con capacidad legal. Cuando
                actúe en representación de otra persona, deberá tener las facultades correspondientes. El usuario se
                compromete a proporcionar información veraz y actualizada, así como a comunicar las circunstancias
                relevantes del inmueble, incluyendo adeudos, gravámenes, copropiedad, controversias y problemas de
                posesión.
            </p>
        ),
    },
    {
        id: 'evaluacion-del-inmueble',
        title: 'Evaluación del inmueble',
        content: (
            <p>
                La evaluación podrá requerir información adicional, revisión documental, visitas previamente acordadas,
                avalúos y verificación de adeudos o gravámenes. El envío de información o documentos no acredita por sí
                mismo la propiedad del inmueble ni sustituye las verificaciones correspondientes. Las visitas al inmueble
                deberán realizarse con autorización de quien legalmente pueda otorgarla.
            </p>
        ),
    },
    {
        id: 'estimaciones-y-ofertas',
        title: 'Estimaciones y ofertas',
        content: (
            <p>
                Las estimaciones identificadas como preliminares estarán sujetas a las verificaciones y condiciones
                informadas al usuario. Las propuestas formales deberán establecer el precio, su vigencia, la forma de pago
                y las condiciones aplicables. También deberán señalar los gastos, adeudos o deducciones que correspondan y
                el importe neto estimado que recibiría el vendedor. Cualquier modificación deberá comunicarse y ser
                aceptada para continuar con la operación, sin perjuicio de los efectos legales de los acuerdos previamente
                celebrados.
            </p>
        ),
    },
    {
        id: 'plazos',
        title: 'Plazos',
        content: (
            <p>
                Los tiempos de evaluación, presentación de ofertas y cierre dependerán de las características de cada caso,
                la documentación disponible y la intervención de terceros. Las referencias publicitarias sobre rapidez
                deberán entenderse conforme a las condiciones anunciadas. Estos términos no dejan sin efecto compromisos
                expresamente asumidos ni derechos derivados de la publicidad conforme a la legislación aplicable.
            </p>
        ),
    },
    {
        id: 'costos-y-comisiones',
        title: 'Costos y comisiones',
        content: (
            <p>
                El envío de formularios y las solicitudes iniciales de información no generan por sí mismos una obligación
                de pago. Cuando se anuncie una operación sin comisiones, se respetará esa condición conforme a su alcance.
                Los impuestos, gastos notariales, avalúos, certificados, cancelaciones de gravámenes y otros conceptos
                aplicables deberán informarse y acordarse antes de asumir obligaciones, indicando quién deberá cubrirlos.
                No se cobrarán servicios adicionales sin autorización previa.
            </p>
        ),
    },
    {
        id: 'propiedades-con-adeudos',
        title: 'Propiedades con adeudos o problemas jurídicos',
        content: (
            <p>
                Presentar un inmueble para evaluación no cancela créditos, adeudos, gravámenes ni procedimientos legales.
                Su liquidación, regularización o cancelación dependerá de los acuerdos y procedimientos aplicables. Las
                obligaciones existentes continuarán vigentes mientras no se modifiquen o extingan legalmente. El Sitio no
                representa a Infonavit, Fovissste, instituciones bancarias ni autoridades por el hecho de evaluar
                propiedades relacionadas con dichas entidades.
            </p>
        ),
    },
    {
        id: 'formalizacion-de-la-operacion',
        title: 'Formalización de la operación',
        content: (
            <p>
                El envío de formularios, fotografías o documentos no transfiere la propiedad ni la posesión de un inmueble
                y tampoco obliga al usuario a venderlo. Toda operación requerirá el consentimiento de las partes y el
                cumplimiento de las formalidades legales correspondientes, incluida la intervención de notario público
                cuando proceda. Los contratos específicos establecerán las condiciones definitivas de cada operación,
                respetando las disposiciones legales de cumplimiento obligatorio.
            </p>
        ),
    },
    {
        id: 'documentos-y-fotografias',
        title: 'Documentos y fotografías',
        content: (
            <p>
                El usuario únicamente deberá proporcionar archivos que tenga derecho a compartir y que sean pertinentes
                para su solicitud. Su envío no transfiere derechos de propiedad intelectual ni autoriza su publicación con
                fines publicitarios. Cualquier uso publicitario que requiera autorización se acordará por separado. La
                información recibida se utilizará conforme a las finalidades establecidas en el Aviso de Privacidad.
            </p>
        ),
    },
    {
        id: 'privacidad-y-comunicaciones',
        title: 'Privacidad y comunicaciones',
        content: (
            <p>
                El tratamiento de la información proporcionada mediante el Sitio se regirá por el Aviso de Privacidad disponible en <Link to={privacyNoticePath}>{siteOrigin + privacyNoticePath}</Link>. Al solicitar atención, el usuario pide recibir las comunicaciones necesarias para responder su consulta y dar seguimiento a su solicitud. Las comunicaciones publicitarias adicionales se sujetarán al Aviso de Privacidad y a los consentimientos que correspondan. La aceptación de estos términos no sustituye los consentimientos específicos exigidos por la legislación aplicable.
            </p>
        ),
    },
    {
        id: 'uso-permitido',
        title: 'Uso permitido',
        content: (
            <p>
                El usuario se obliga a utilizar el Sitio de forma lícita. Queda prohibido proporcionar información falsa o
                documentos alterados, suplantar a propietarios o representantes, compartir información de terceros sin
                autorización o fundamento legítimo, cargar archivos maliciosos, acceder sin autorización a sistemas o
                información, interferir con el funcionamiento del Sitio o utilizarlo para actividades ilícitas. Podrán
                restringirse los usos que incumplan estas disposiciones mediante medidas proporcionales, respetando los
                derechos que correspondan al usuario.
            </p>
        ),
    },
    {
        id: 'propiedad-intelectual',
        title: 'Propiedad intelectual',
        content: (
            <p>
                Los textos, diseños, imágenes, marcas, logotipos y demás contenidos del Sitio pertenecen a sus titulares o
                se utilizan con autorización. Su consulta no concede derechos de explotación comercial. Cualquier
                reproducción o utilización deberá respetar la legislación aplicable y los derechos de sus titulares.
            </p>
        ),
    },
    {
        id: 'disponibilidad-y-responsabilidad',
        title: 'Disponibilidad y responsabilidad',
        content: (
            <p>
                Se procurará mantener el Sitio disponible y actualizado. Sin embargo, podrán presentarse interrupciones por
                mantenimiento, fallas técnicas o causas externas. Las responsabilidades se determinarán conforme a la
                legislación aplicable. Estos términos no excluyen responsabilidades que legalmente no puedan limitarse ni
                implican una renuncia a derechos irrenunciables.
            </p>
        ),
    },
    {
        id: 'modificaciones',
        title: 'Modificaciones',
        content: (
            <p>
                Las actualizaciones de estos términos se publicarán en el Sitio con su fecha correspondiente. Los cambios
                se aplicarán hacia el futuro y no modificarán por sí mismos contratos celebrados, ofertas vigentes ni
                derechos adquiridos. Cuando sea necesaria una nueva aceptación, se solicitará mediante el mecanismo
                correspondiente.
            </p>
        ),
    },
    {
        id: 'legislacion-y-controversias',
        title: 'Legislación y controversias',
        content: (
            <p>
                Estos términos se regirán por la legislación mexicana aplicable. Las consultas podrán presentarse mediante
                los canales habilitados en el Sitio, sin que ello sea un requisito previo para acudir ante las autoridades
                competentes. Cualquier controversia se resolverá respetando las reglas de competencia y los derechos que
                legalmente correspondan a las partes.
            </p>
        ),
    },
];

export default function TermsPage() {
    return (
        <main className={`${styles.page} ${styles.legalPage}`} aria-labelledby="terms-title">
            {/* Al aprobar la publicación, quitar el noindex y añadir la URL al sitemap. */}
            <TitleSEO
                title="Términos y Condiciones | Compramos Casas"
                description="Conoce los términos y condiciones de uso del sitio web y los servicios de compra directa de inmuebles de Compramos Casas."
                canonical={siteOrigin + '/terminos-servicios'}
                metaNoIndex={true}
            />

            <div className={styles.legalContainer}>
                <header className={styles.legalHeader}>
                    <p className={styles.legalLabel}><IconEscudoCheck /> Información legal</p>
                    <h1 className={styles.legalTitle} id="terms-title">Términos y Condiciones</h1>
                    <p className={styles.legalSubtitle}>Compramos Casas | Pro Consultores</p>
                    <p className={styles.legalDate}>
                        Última actualización:{' '}
                        <time dateTime={lastUpdated}>
                            {new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeZone: 'UTC' })
                                .format(new Date(lastUpdated + 'T00:00:00Z'))}
                        </time>.
                    </p>
                </header>

                <nav className={styles.legalIndex} aria-labelledby="terms-index-title">
                    <p id="terms-index-title">Índice de contenidos</p>
                    <ol>
                        {sections.map(({ id, title }) => (
                            <li key={id}><a href={`#${id}`}>{title}</a></li>
                        ))}
                    </ol>
                </nav>

                <div className={styles.legalContent}>
                    {sections.map(({ id, title, content }, index) => (
                        <section className={styles.legalSection} id={id} key={id} aria-labelledby={`${id}-titulo`} tabIndex={-1}>
                            <h2 id={`${id}-titulo`}>{index + 1}. {title}</h2>
                            {content}
                        </section>
                    ))}
                </div>
            </div>
        </main>
    );
}
