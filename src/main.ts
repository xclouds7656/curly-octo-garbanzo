import "./styles/main.scss";

type PageId = "home" | "about" | "contact";

const pageAttr = document.body.dataset.page;
const page: PageId =
  pageAttr === "about" || pageAttr === "contact" ? pageAttr : "home";

const app = document.querySelector<HTMLElement>("#app");

const pageContent: Record<PageId, () => string> = {
  home: () => `
    <section class="hero">
      <h1>Welcome to the Web Scaffold</h1>
      <p>
        Get started by editing <code>src/main.ts</code> and <code>src/styles/main.scss</code>.
        Vite handles TypeScript and SCSS out of the box, so you can focus on building.
      </p>
      <a class="hero__cta" href="/about.html">Learn more</a>
    </section>
  `,
  about: () => `
    <section class="content-block">
      <h1>About this starter</h1>
      <p>
        This project is a lightweight starting point powered by Vite, featuring TypeScript support,
        modular SCSS, and a multi-page setup. Customize it to match your team's needs.
      </p>
      <p>
        Expand the <code>src</code> directory with reusable modules, components, and styles tailored for your project.
      </p>
    </section>
  `,
  contact: () => `
    <section class="content-block">
      <h1>Contact</h1>
      <p>
        Have questions or ideas for improvements? Open a pull request or file an issue to collaborate with the team.
      </p>
      <form class="contact-form" aria-label="Contact form">
        <label class="contact-form__field">
          <span>Name</span>
          <input type="text" name="name" placeholder="Your name" required />
        </label>
        <label class="contact-form__field">
          <span>Email</span>
          <input type="email" name="email" placeholder="you@example.com" required />
        </label>
        <label class="contact-form__field">
          <span>Message</span>
          <textarea name="message" rows="4" placeholder="How can we help?" required></textarea>
        </label>
        <button class="contact-form__submit" type="submit">Send message</button>
      </form>
    </section>
  `,
};

if (app) {
  app.innerHTML = pageContent[page]();
}

const year = new Date().getFullYear().toString();
const yearTargets = document.querySelectorAll<HTMLElement>("#year");

yearTargets.forEach((target) => {
  target.textContent = year;
});
