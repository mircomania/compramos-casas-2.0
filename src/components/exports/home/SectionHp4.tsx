import IconCheckNaranja from '../../../assets/images/icons/check-naranja';
import debtPoster from '../../../assets/videos/video-tes-adeudo.jpg';
import debtWebm from '../../../assets/videos/video-tes-adeudo.webm';
import debtMp4 from '../../../assets/videos/video-tes-adeudo.mp4';
import occupiedPoster from '../../../assets/videos/video-tes-invadida.jpg';
import occupiedWebm from '../../../assets/videos/video-tes-invadida.webm';
import occupiedMp4 from '../../../assets/videos/video-tes-invadida.mp4';
import vandalizedPoster from '../../../assets/videos/video-tes-vandalizada.jpg';
import vandalizedWebm from '../../../assets/videos/video-tes-vandalizada.webm';
import vandalizedMp4 from '../../../assets/videos/video-tes-vandalizada.mp4';
import styles from '../../../styles/modules/home/home4.module.css';
import { VideoPlayer } from '../../common/VideoPlayer';

// Asociaciones provisionales. Confirmar cada video y su atribución antes de publicar.
const testimonials = [
    {
        location: 'CDMX • Notaría 142',
        quote: 'Encontré en Compramos Casas el apoyo y la asesoría que necesitaba para resolver una situación complicada con mi propiedad. Durante todo el proceso estuvieron pendientes de mí, me mantuvieron informado y nunca me dejaron solo. Hoy mi situación está resuelta.',
        name: 'Miguel Alejandro',
        description: 'Solución a una situación inmobiliaria complicada.',
        videoTitle: 'la entrevista del caso de casa invadida',
        videoId: 'invadida',
        poster: occupiedPoster,
        webm: occupiedWebm,
        mp4: occupiedMp4,
    },
    {
        location: 'Monterrey • Notaría 88',
        quote: 'Tenía una casa deshabitada y los adeudos seguían acumulándose. Pensé que tendría que invertir mucho dinero para poder venderla, pero al conocer Compramos Casas encontré una solución. Me acompañaron durante todo el proceso y me quitaron un gran peso de encima.',
        name: 'Martha Gutiérrez',
        description: 'Venta de propiedad deshabitada con adeudos.',
        videoTitle: 'la entrevista del caso de adeudo',
        videoId: 'adeudo',
        poster: debtPoster,
        webm: debtWebm,
        mp4: debtMp4,
    },
    {
        location: 'Guadalajara • Notaría 21',
        quote: 'Mi casa estaba muy dañada y no quería invertir en remodelaciones para poder venderla. Al conocer Compramos Casas encontré una alternativa y recibí asesoría y acompañamiento durante todo el proceso. Siempre estuvieron pendientes de mí y me brindaron la confianza que necesitaba.',
        name: 'Elsa Escobedo',
        description: 'Venta de propiedad dañada sin remodelaciones.',
        videoTitle: 'la entrevista del caso de casa vandalizada',
        videoId: 'vandalizada',
        poster: vandalizedPoster,
        webm: vandalizedWebm,
        mp4: vandalizedMp4,
    },
];

export const SectionHp4 = () => (
    <section id="testimonios" className="home-section" aria-labelledby="testimonials-title" tabIndex={-1}>
        <div className="home-container">
            <header className="home-intro">
                <p className="home-eyebrow">
                    <IconCheckNaranja /> Testimonios en video
                </p>
                <h2 id="testimonials-title">Historias Reales de Familias que Vendieron con Éxito</h2>
                <p>Conoce cómo resolvimos situaciones complejas directamente con sus protagonistas frente al Notario.</p>
            </header>

            <div className={styles.cards}>
                {testimonials.map(({ location, quote, name, description, videoTitle, videoId, poster, webm, mp4 }) => (
                    <article key={name} className={styles.card}>
                        <VideoPlayer
                            dataCta={`home-video-${videoId}-btn`}
                            title={videoTitle}
                            poster={poster}
                            webm={webm}
                            mp4={mp4}
                            className={styles.video}
                        >
                            <p className={styles.location}>{location}</p>
                        </VideoPlayer>
                        <div className={styles.content}>
                            <p className={styles.stars} aria-hidden="true">
                                ★★★★★
                            </p>
                            <blockquote>
                                <p>“{quote}”</p>
                            </blockquote>
                            <div className={styles.attribution}>
                                <h3>{name}</h3>
                                <p>{description}</p>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>
);
