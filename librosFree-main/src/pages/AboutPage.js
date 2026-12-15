export function renderAboutPage() {
  return `
    <section class="section-block">
      <div class="container">
        <div class="section-header">
          <span class="section-kicker">Nuestra identidad</span>
          <h1 class="section-title">conoce nuestro proyecto</h1>
          <p class="section-subtitle">
            Conoce nuestro proyecto de club de lectura y cómo buscamos fomentar el hábito lector mediante la tecnología.
          </p>
        </div>

        <div class="about-grid" style="margin-bottom: 1.75rem;">
          <div class="info-card highlight">
            <span style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--color-gold);font-weight:700;">¿Quiénes somos?</span>
            <h3 style="font-size:1.35rem;margin:0.4rem 0 0.75rem;">Estudiantes que promueven la lectura</h3>
            <p style="font-size:1rem;line-height:1.65;color:var(--color-cream);">
              Somos estudiantes de la I.E. Alejandro Sánchez Arteaga y, con el apoyo de nuestro profesor Frankli, del área de Educación para el Trabajo (EPT), estamos elaborando un proyecto de club de lectura a través de esta página web.
            </p>
          </div>

          <div class="info-card highlight">
            <span style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--color-gold);font-weight:700;">Nuestro objetivo</span>
            <h3 style="font-size:1.35rem;margin:0.4rem 0 0.75rem;">Fortalecer el hábito lector</h3>
            <p style="font-size:1rem;line-height:1.65;color:var(--color-cream);">
              Buscamos que los estudiantes desarrollen el hábito lector y fortalezcan su comprensión mediante el uso de la tecnología, para que en el futuro puedan desenvolverse mejor en diferentes ámbitos.
            </p>
          </div>
        </div>

        <div class="about-grid">
          <article class="info-card">
            <h3 style="font-size:1.22rem;margin-bottom:0.65rem;">¿Qué encontrarás en LibrosFree?</h3>
            <p style="font-size:0.93rem;color:var(--color-text-body);">
              Nuestra página web cuenta con libros reconocidos y lecturas de interés personal, para que los estudiantes puedan descubrir nuevas historias, explorar diferentes temas y disfrutar de la lectura.
            </p>
          </article>

          <article class="info-card">
            <h3 style="font-size:1.22rem;margin-bottom:0.65rem;">Comprueba lo que aprendiste</h3>
            <p style="font-size:0.93rem;color:var(--color-text-body);">
              Al finalizar cada lectura, ofrecemos preguntas que permiten comprobar la comprensión, el razonamiento y el aprendizaje de lo leído.
            </p>
          </article>

          <article class="info-card">
            <h3 style="font-size:1.22rem;margin-bottom:0.65rem;">La tecnología como herramienta</h3>
            <p style="font-size:0.93rem;color:var(--color-text-body);">
              Utilizamos la tecnología para acercar los libros a los estudiantes y brindarles una manera práctica y accesible de leer desde sus dispositivos.
            </p>
          </article>

          <article class="info-card">
            <h3 style="font-size:1.22rem;margin-bottom:0.65rem;">Nuestro compromiso</h3>
            <p style="font-size:0.93rem;color:var(--color-text-body);">
              Queremos motivar a más estudiantes a leer, mejorar su comprensión y desarrollar sus conocimientos, porque creemos que cada lectura puede abrir nuevas oportunidades para el futuro.
            </p>
          </article>
        </div>
      </div>
    </section>
  `;
}
