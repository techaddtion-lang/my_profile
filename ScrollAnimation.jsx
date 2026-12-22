import { useEffect, useRef } from "react";
const agencyConcept = "/assets/Creative Agency — Website Design Concept.jpg";
const fitnessConcept = "/assets/Gyroz —  Web Design for Fitness & Sportswear.jpg";
const aiConcept = "/assets/ЗАКАЖИТЕ ПРЕЗЕНТАЦИЮ, НАЖАВ КНОПКУ “ПЕРЕЙТИ” ПОД ПОСТОМ.jpg";
const codingImage = "/assets/coding-workflow.png";
const bookImage = "/assets/download.jpg";
const bookDesignImage = "/assets/Дизайн сайта про книжный магазин.jpg";
const trekkingImage = "/assets/trekking_png by DAVID HALLUIN.jpg";
const peopleImage = "/assets/download (1).jpg";
const socialMediaImage = "/assets/download (2).jpg";
const socialGrowthImage =
  "/assets/🚀 Grow Your Brand Online _ 📈 SEO, Ads, Social Media & More _ 🎯 Digital Marketing Tips & Tricks _.jpg";
const guitarImage =
  "/assets/Yamaha Pacifica 112V Electric Guitar_ HSS Pickups & Natural Wood Specs 🎸.jpg";
const videoClip = "/assets/vidssave.com avatar 720P.mp4";
const frames = Array.from(
  { length: 96 },
  (_, index) => `/assets/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`,
);

const hobbies = [
  {
    category: "01 / Code + AI",
    title: "Building ideas into something real.",
    description:
      "I love coding because it turns a curious thought into something people can use. Exploring AI adds a new layer of possibility, helping me experiment, solve problems, and bring ambitious ideas to life.",
    tags: ["Creative coding", "AI", "Always learning"],
    media: (
      <div className="grid h-full grid-cols-2 gap-2 p-2">
        <img
          src={codingImage}
          alt="Code experiment and interactive web design"
          className="h-full w-full rounded-2xl object-cover object-[center_40%]"
        />
        <img
          src={aiConcept}
          alt="AI brand experience concept with vivid orange visuals"
          className="h-full w-full rounded-2xl object-cover object-[center_20%]"
        />
      </div>
    ),
  },
  {
    category: "02 / Reading",
    title: "A good book opens another world.",
    description:
      "Reading gives me space to slow down, learn from different perspectives, and let new ideas settle. I enjoy both getting lost in a story and exploring thoughtful book and editorial design.",
    tags: ["Books", "New perspectives", "Design"],
    media: (
      <div className="grid h-full grid-cols-2 gap-2 p-2">
        <img
          src={bookImage}
          alt="Reading a book while travelling by train"
          className="h-full w-full rounded-2xl object-cover object-center"
        />
        <img
          src={bookDesignImage}
          alt="Warm-toned bookstore and book website design"
          className="h-full w-full rounded-2xl object-cover object-[center_15%]"
        />
      </div>
    ),
  },
  {
    category: "03 / Travel + Trekking",
    title: "Take the trail. Find a new point of view.",
    description:
      "Travelling and trekking take me beyond the familiar. I love the challenge of a new route, the quiet of the outdoors, and the fresh perspective that comes from seeing somewhere for the first time.",
    tags: ["Travel", "Trekking", "Outdoors"],
    media: (
      <img
        src={trekkingImage}
        alt="Hiker following a mountain trail beneath a wide open sky"
        className="h-full w-full object-cover object-center"
      />
    ),
  },
  {
    category: "04 / Meeting people",
    title: "Every conversation can spark an idea.",
    description:
      "I enjoy meeting people, hearing the stories behind what they do, and discovering what we might create together. Good connections make collaboration more thoughtful and a lot more fun.",
    tags: ["People", "Ideas", "Collaboration"],
    media: (
      <img
        src={peopleImage}
        alt="Friends sharing a view together at sunset"
        className="h-full w-full object-cover object-center"
      />
    ),
  },
  {
    category: "05 / Social media",
    title: "Helping good brands find their people.",
    description:
      "I like shaping social media into more than a stream of posts: a clear voice, useful content, and a community that feels real. The goal is steady, meaningful growth that fits the brand.",
    tags: ["Social strategy", "Content", "Brand growth"],
    media: (
      <div className="grid h-full grid-cols-2 gap-2 p-2">
        <img
          src={socialMediaImage}
          alt="Creative studio social media campaign concepts"
          className="h-full w-full rounded-2xl object-cover object-center"
        />
        <img
          src={socialGrowthImage}
          alt="Social media manager planning content and brand growth"
          className="h-full w-full rounded-2xl object-cover object-center"
        />
      </div>
    ),
  },
  {
    category: "06 / Guitar",
    title: "Finding a rhythm away from the screen.",
    description:
      "Playing guitar is my way to reset, experiment, and enjoy the moment. Learning a new riff reminds me that progress comes from practice—and that sometimes the best idea starts with simply playing.",
    tags: ["Guitar", "Practice", "Music"],
    media: (
      <img
        src={guitarImage}
        alt="Electric guitar in a warm, intimate music studio"
        className="h-full w-full object-cover object-[center_35%]"
      />
    ),
  },
  {
    category: "07 / Videography",
    title: "Capturing the feeling, not just the moment.",
    description:
      "Videography lets me bring movement, sound, and atmosphere together. I enjoy looking for the small details that make a scene feel alive, then shaping them into a story people want to watch.",
    tags: ["Video", "Storytelling", "Visual details"],
    media: (
      <video
        src={videoClip}
        aria-label="A short personal videography clip"
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        controls
        preload="metadata"
      />
    ),
  },
];

export default function ScrollAnimation() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((element) => {
        element.classList.add("is-visible");
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      revealObserver.observe(element);
    });

    return () => {
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!section || !canvas || !context || frames.length === 0) return;

    const retouchCanvas = document.createElement("canvas");
    retouchCanvas.width = 128;
    retouchCanvas.height = 96;
    const retouchContext = retouchCanvas.getContext("2d");

    const images = frames.map((src) => {
      const image = new Image();
      image.onload = scheduleRender;
      image.src = src;
      return image;
    });

    let currentFrame = 0;
    let targetFrame = 0;
    let animationFrameId = null;
    let canvasWidth = 0;
    let canvasHeight = 0;
    let pixelRatio = 1;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const drawFrame = () => {
      const image = images[Math.round(currentFrame)];
      if (!image?.complete || !image.naturalWidth) return;

      const scale = Math.min(
        canvasWidth / image.naturalWidth,
        canvasHeight / image.naturalHeight,
      );
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      const drawX = (canvasWidth - drawWidth) / 2;
      const drawY = (canvasHeight - drawHeight) / 2;

      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.drawImage(
        image,
        0,
        0,
        image.naturalWidth,
        image.naturalHeight,
        drawX,
        drawY,
        drawWidth,
        drawHeight,
      );

      if (retouchContext) {
        const patchWidth = image.naturalWidth * 0.1;
        const patchHeight = image.naturalHeight * 0.13;
        const targetX = image.naturalWidth * 0.865;
        const targetY = image.naturalHeight * 0.755;

        retouchContext.clearRect(0, 0, retouchCanvas.width, retouchCanvas.height);
        retouchContext.drawImage(
          image,
          targetX - patchWidth,
          targetY,
          patchWidth,
          patchHeight,
          0,
          0,
          retouchCanvas.width,
          retouchCanvas.height,
        );
        retouchContext.globalCompositeOperation = "destination-in";
        const feather = retouchContext.createRadialGradient(64, 48, 24, 64, 48, 63);
        feather.addColorStop(0, "rgba(255, 255, 255, 1)");
        feather.addColorStop(0.8, "rgba(255, 255, 255, 0.95)");
        feather.addColorStop(1, "rgba(255, 255, 255, 0)");
        retouchContext.fillStyle = feather;
        retouchContext.fillRect(0, 0, retouchCanvas.width, retouchCanvas.height);
        retouchContext.globalCompositeOperation = "source-over";

        context.save();
        context.beginPath();
        context.ellipse(
          drawX + (targetX + patchWidth / 2) * scale,
          drawY + (targetY + patchHeight / 2) * scale,
          (patchWidth / 2) * scale,
          (patchHeight / 2) * scale,
          0,
          0,
          Math.PI * 2,
        );
        context.clip();
        context.filter = `blur(${Math.max(1, 3 * scale)}px)`;
        context.drawImage(
          retouchCanvas,
          drawX + targetX * scale,
          drawY + targetY * scale,
          patchWidth * scale,
          patchHeight * scale,
        );
        context.restore();
      }
    };

    function scheduleRender() {
      if (animationFrameId === null) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    }

    function render() {
      animationFrameId = null;
      const difference = targetFrame - currentFrame;

      if (prefersReducedMotion) {
        currentFrame = targetFrame;
      } else if (Math.abs(difference) > 0.01) {
        currentFrame += difference * 0.2;
      } else {
        currentFrame = targetFrame;
      }

      drawFrame();

      if (Math.abs(targetFrame - currentFrame) > 0.01) {
        scheduleRender();
      }
    }

    const updateTarget = () => {
      const scrollDistance = section.offsetHeight - window.innerHeight;
      const scrolled = -section.getBoundingClientRect().top;
      const progress =
        scrollDistance > 0
          ? Math.min(1, Math.max(0, scrolled / scrollDistance))
          : 0;

      targetFrame = progress * (images.length - 1);
      scheduleRender();
    };

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvasWidth = bounds.width;
      canvasHeight = bounds.height;
      canvas.width = Math.round(canvasWidth * pixelRatio);
      canvas.height = Math.round(canvasHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      scheduleRender();
    };

    resizeCanvas();
    updateTarget();
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
      images.forEach((image) => {
        image.onload = null;
      });
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#0b0908] text-[#f6f1e9]">
      <section ref={sectionRef} className="relative h-[180vh]">
        <div className="sticky top-0 h-screen overflow-hidden bg-[radial-gradient(ellipse_at_68%_42%,rgba(255,105,30,0.3),transparent_56%),#100a08]">
          <canvas
            ref={canvasRef}
            aria-label="Scroll-controlled portrait animation"
            className="absolute inset-0 h-full w-full opacity-70 mix-blend-screen"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0908]/80 via-[#0b0908]/20 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0908]/75 via-transparent to-[#0b0908]/30" />

          <header className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 sm:px-10 lg:px-14">
            <a href="#home" className="text-xl font-bold tracking-[-0.08em]">
              orbit<span className="text-[#ff6b2c]">.</span>
            </a>
            <nav className="hidden items-center gap-8 rounded-full border border-white/10 bg-black/25 px-7 py-3 text-xs text-white/75 backdrop-blur-md md:flex">
              <a className="text-white" href="#home">Home</a>
              <a className="transition hover:text-[#ff7a3d]" href="#services">Services</a>
              <a className="transition hover:text-[#ff7a3d]" href="#work">Work</a>
              <a className="transition hover:text-[#ff7a3d]" href="#life">Life</a>
            </nav>
            <a
              href="#contact"
              className="rounded-full bg-[#ff6b2c] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-[#ff8a50]"
            >
              Contact us <span aria-hidden="true" className="ml-2">↗</span>
            </a>
          </header>

          <div
            id="home"
            className="hero-copy absolute inset-x-0 top-1/2 z-10 mx-auto w-full max-w-[1440px] -translate-y-1/2 px-6 sm:px-10 lg:px-14"
          >
            <p className="mb-6 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
              <span className="h-px w-8 bg-[#ff6b2c]" />
              Independent creative studio · Est. 2016
            </p>
            <h1 className="max-w-4xl text-[clamp(3.6rem,10vw,9rem)] font-medium uppercase leading-[0.78] tracking-[-0.09em]">
              Make your
              <br />
              brand <span className="text-[#ff6b2c]">move.</span>
            </h1>
            <p className="mt-10 max-w-xs text-sm leading-6 text-white/70">
              We build distinctive brands and digital experiences for people
              shaping what&apos;s next.
            </p>
          </div>

          <div className="absolute inset-x-6 bottom-7 z-10 mx-auto flex max-w-[1440px] items-end justify-between sm:inset-x-10 lg:inset-x-14">
            <div className="flex gap-2">
              <div className="min-w-24 rounded-2xl bg-[#f6f1e9] px-4 py-3 text-[#15100d]">
                <strong className="block text-2xl font-medium tracking-[-0.06em]">120+</strong>
                <span className="text-[9px] text-black/55">Brands in motion</span>
              </div>
              <div className="min-w-24 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 backdrop-blur-md">
                <strong className="block text-2xl font-medium tracking-[-0.06em]">08</strong>
                <span className="text-[9px] text-white/55">Years independent</span>
              </div>
            </div>
            <span className="hidden text-[9px] uppercase tracking-[0.18em] text-white/55 sm:block">
              Scroll to explore ↓
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <section
          aria-label="Selected partners"
          className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-white/10 py-8 text-xs font-medium tracking-wide text-white/45 sm:py-10"
        >
          <span className="max-w-32 text-[10px] leading-4 text-white/55">
            Good company we keep
          </span>
          <span className="font-serif text-lg">northstar</span>
          <span className="text-base font-bold tracking-[-0.08em]">kinfolk®</span>
          <span className="font-serif text-lg italic">sundays</span>
          <span className="text-sm font-semibold tracking-[0.12em]">FORME</span>
          <span className="font-serif text-lg">common ground</span>
        </section>

        <section id="services" className="reveal pb-24 sm:pb-32">
          <div className="mb-8 flex items-end justify-between gap-6">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#ff7a3d]">
              (01 — What we do)
            </p>
            <p className="max-w-52 text-right text-xs leading-5 text-white/50">
              Thoughtful by design. Built to make a difference.
            </p>
          </div>
          <h2 className="mb-8 max-w-3xl text-4xl font-medium uppercase leading-none tracking-[-0.07em] sm:text-6xl">
            Small team.
            <br />
            <span className="text-white/45">Big energy.</span>
          </h2>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              ["01", "Brand identity", "Strategy, naming, visual systems"],
              ["02", "Digital experiences", "Websites, products, interaction"],
              ["03", "Creative direction", "Campaigns, content, art direction"],
            ].map(([number, title, description]) => (
              <a
                key={number}
                href="mailto:spapu5449@gmail.com"
                className="reveal group flex min-h-52 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#ff6b2c]/60 hover:bg-[#ff6b2c] hover:text-[#15100d] sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="text-[10px] text-white/45 group-hover:text-black/55">{number} / 03</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-sm transition group-hover:rotate-45 group-hover:border-black/20">↗</span>
                </div>
                <div>
                  <h3 className="text-xl tracking-tight sm:text-2xl">{title}</h3>
                  <p className="mt-2 text-xs text-white/50 group-hover:text-black/60">{description}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="reveal border-y border-white/10 py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#ff7a3d] lg:col-span-2">
              (02 — Our point of view)
            </p>
            <div className="lg:col-span-10">
              <h2 className="max-w-5xl text-4xl font-medium uppercase leading-[0.98] tracking-[-0.07em] sm:text-6xl lg:text-7xl">
                We don&apos;t do ordinary.
                <br />
                <span className="text-[#ff6b2c]">Neither should you.</span>
              </h2>
              <p className="mt-7 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                The brands people remember are brave enough to be different.
                We find your edge, then bring it to life with clarity and
                conviction.
              </p>
              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {[
                  ["01", "Strategy first", "Find the idea only you can own."],
                  ["02", "Made with intent", "Every detail earns its place."],
                  ["03", "Built to matter", "Make a difference that lasts."],
                ].map(([number, title, description]) => (
                  <div
                    key={number}
                    className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:p-6"
                  >
                    <span className="text-[10px] tracking-[0.16em] text-[#ff7a3d]">{number} / 03</span>
                    <h3 className="mt-8 text-lg tracking-tight">{title}</h3>
                    <p className="mt-2 text-xs leading-5 text-white/45">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            <div className="flex min-h-48 items-center gap-6 rounded-2xl border border-white/10 bg-[#151311] p-6 sm:p-8">
              <span className="grid h-28 w-28 shrink-0 place-items-center rounded-full border border-dashed border-[#ff6b2c]/50 text-4xl font-medium tracking-[-0.08em] text-[#ff6b2c]">
                12+
              </span>
              <p className="max-w-44 text-xs leading-5 text-white/55">
                years turning ambitious ideas into clear, confident brands.
              </p>
            </div>
            <div className="flex min-h-48 flex-col justify-center rounded-2xl bg-[#ff6b2c] p-6 text-[#17100c] sm:p-8">
              <strong className="text-6xl font-medium tracking-[-0.09em] sm:text-7xl">86%</strong>
              <span className="mt-2 text-xs text-black/65">
                of our work comes from people telling our story.
              </span>
            </div>
          </div>
        </section>

        <section id="work" className="border-t border-white/10 py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#ff7a3d]">
                (03 — Selected work)
              </p>
              <h2 className="text-4xl font-medium uppercase tracking-[-0.07em] sm:text-6xl">
                Made to be
                <br className="sm:hidden" /> noticed.
              </h2>
            </div>
            <a href="mailto:spapu5449@gmail.com" className="text-xs text-white/60 transition hover:text-[#ff7a3d]">
              Three ideas. One point of view. <span className="ml-2 text-[#ff6b2c]">↗</span>
            </a>
          </div>
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            <article className="reveal group lg:col-span-7">
              <a href="mailto:spapu5449@gmail.com" className="relative block overflow-hidden rounded-2xl bg-[#1a100c]">
                <img
                  src={agencyConcept}
                  alt="Creative agency concept with a tiger and bold orange campaign imagery"
                  className="aspect-square w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/10" />
                <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/20 px-3 py-2 text-[9px] uppercase tracking-[0.15em] backdrop-blur">
                  Brand world · 2025
                </span>
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between sm:inset-x-7 sm:bottom-7">
                  <div>
                    <h3 className="text-2xl font-medium tracking-[-0.05em] sm:text-4xl">Made to be noticed</h3>
                    <p className="mt-2 text-xs text-white/65">A fearless identity for the next generation.</p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ff6b2c] text-lg text-black">↗</span>
                </div>
              </a>
            </article>
            <div className="grid gap-8 lg:col-span-5">
              <article className="reveal group">
                <a href="mailto:spapu5449@gmail.com" className="relative block overflow-hidden rounded-2xl bg-[#f56616]">
                  <img
                    src={fitnessConcept}
                    alt="Gyroz fitness and sportswear website concept in vivid orange"
                    className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/5" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/15 px-3 py-2 text-[9px] uppercase tracking-[0.15em] backdrop-blur">
                    Digital · Sport
                  </span>
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                    <div>
                      <h3 className="text-xl font-medium tracking-tight sm:text-2xl">Gyroz — in motion</h3>
                      <p className="mt-1 text-[10px] text-white/70">Performance made personal.</p>
                    </div>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ff6b2c] text-black">↗</span>
                  </div>
                </a>
              </article>
              <article className="reveal group">
                <a href="mailto:spapu5449@gmail.com" className="relative block overflow-hidden rounded-2xl bg-[#21120d]">
                  <img
                    src={aiConcept}
                    alt="WMT AI digital transformation website concept with glowing orange details"
                    className="aspect-[16/10] w-full object-cover object-[center_24%] transition duration-700 group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/10" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/20 px-3 py-2 text-[9px] uppercase tracking-[0.15em] backdrop-blur">
                    Digital · AI
                  </span>
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                    <div>
                      <h3 className="text-xl font-medium tracking-tight sm:text-2xl">WMT AI — next, made clear</h3>
                      <p className="mt-1 text-[10px] text-white/70">Complexity turned into momentum.</p>
                    </div>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ff6b2c] text-black">↗</span>
                  </div>
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="life" className="py-20 sm:py-28">
          <div className="reveal mb-14 grid gap-7 lg:grid-cols-12 lg:items-end">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#ff7a3d] lg:col-span-2">
              (04 — Things I love)
            </p>
            <div className="lg:col-span-10">
              <h2 className="max-w-5xl text-4xl font-medium uppercase leading-[0.95] tracking-[-0.07em] sm:text-6xl lg:text-7xl">
                Curious in every direction.
                <br />
                <span className="text-[#ff6b2c]">Always creating.</span>
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                From code and AI to books, trails, music, and the people I meet,
                these are the things that keep me learning and inspired.
              </p>
            </div>
          </div>

          <div className="space-y-10 sm:space-y-14">
            {hobbies.map((hobby, index) => {
              const isReversed = index % 2 === 1;

              return (
                <article
                  key={hobby.category}
                  className="reveal grid items-center gap-7 md:grid-cols-2 md:gap-12"
                >
                  <div
                    className={`group relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#1a100c] ${
                      isReversed ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    {hobby.media}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/35 px-3 py-2 text-[9px] uppercase tracking-[0.15em] backdrop-blur">
                      {hobby.category.split("/ ")[1]}
                    </span>
                  </div>
                  <div
                    className={`md:py-8 ${
                      isReversed ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#ff7a3d]">
                      {hobby.category}
                    </p>
                    <h3 className="mt-5 max-w-lg text-3xl font-medium uppercase leading-[1.02] tracking-[-0.06em] sm:text-5xl">
                      {hobby.title}
                    </h3>
                    <p className="mt-5 max-w-lg text-sm leading-7 text-white/55">
                      {hobby.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {hobby.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 px-3 py-2 text-[10px] text-white/55"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="contact"
          className="reveal mb-20 scroll-mt-8 overflow-hidden rounded-3xl bg-[#f3eee7] px-6 py-12 text-[#17100c] sm:mb-28 sm:px-12 sm:py-16 lg:px-16"
        >
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#b74720]">
                Have an idea? Let&apos;s connect.
              </p>
              <h2 className="max-w-3xl text-4xl font-medium uppercase leading-[0.92] tracking-[-0.07em] sm:text-6xl">
                Let&apos;s make
                <br />
                <span className="text-[#f15b24]">something matter.</span>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-6 text-black/60">
                Have a project, question, or just an idea to share? Choose
                whichever way feels easiest.
              </p>
            </div>
            <div className="grid gap-3 md:col-span-7 md:grid-cols-3">
              <a
                href="https://wa.me/917894533726"
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-28 flex-col justify-between rounded-2xl border border-black/10 bg-white/45 p-5 transition hover:bg-white"
              >
                <span className="text-[9px] uppercase tracking-[0.16em] text-black/50">
                  WhatsApp
                </span>
                <span className="flex items-center justify-between gap-2 text-sm font-medium">
                  +91 78945 33726
                  <span className="text-[#f15b24] transition group-hover:translate-x-1">
                    ↗
                  </span>
                </span>
              </a>
              <a
                href="mailto:spapu5449@gmail.com"
                className="group flex min-h-28 flex-col justify-between rounded-2xl border border-black/10 bg-white/45 p-5 transition hover:bg-white"
              >
                <span className="text-[9px] uppercase tracking-[0.16em] text-black/50">
                  Email
                </span>
                <span className="flex items-center justify-between gap-2 break-all text-sm font-medium">
                  spapu5449@gmail.com
                  <span className="shrink-0 text-[#f15b24] transition group-hover:translate-x-1">
                    ↗
                  </span>
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/papu-sahoo-0a9084312/"
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-28 flex-col justify-between rounded-2xl border border-black/10 bg-white/45 p-5 transition hover:bg-white"
              >
                <span className="text-[9px] uppercase tracking-[0.16em] text-black/50">
                  LinkedIn
                </span>
                <span className="flex items-center justify-between gap-2 text-sm font-medium">
                  Papu Sahoo
                  <span className="text-[#f15b24] transition group-hover:translate-x-1">
                    ↗
                  </span>
                </span>
              </a>
            </div>
          </div>
        </section>

        <footer className="flex flex-col justify-between gap-5 border-t border-white/10 py-7 text-[10px] text-white/45 sm:flex-row sm:items-center">
          <a href="#home" className="w-fit text-lg font-bold tracking-[-0.08em] text-white">
            orbit<span className="text-[#ff6b2c]">.</span>
          </a>
          <span>Independent by nature. Connected everywhere.</span>
          <a href="mailto:spapu5449@gmail.com" className="transition hover:text-[#ff7a3d]">spapu5449@gmail.com ↗</a>
        </footer>
      </div>
    </main>
  );
}
