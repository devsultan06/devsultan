import Link from "next/link";
import { BaseTemplate } from "../../config/app-data/templates/base";
import { UserSocialsData } from "../../config/user-data/socials";
import { BlurFade } from "../magicui/blur-fade";

export const HeroSection = () => {
  return (
    <header className="container mx-auto px-4 py-8">
      {/* <nav className="flex gap-3 items-center mb-16">
        <Link
          href="/"
          className="text-base hover:text-zinc-400 flex items-center gap-1 group"
        >
          <span className="underline group-hover:decoration-wavy decoration-1">
            Home
          </span>
          <span className="transition-transform duration-200 transform group-hover:rotate-90">
            ↗
          </span>
        </Link>
        <Link
          href="/CV/cv.pdf"
          download
          className="text-base hover:text-zinc-400 flex items-center gap-1 group"
        >
          <span className="underline group-hover:decoration-wavy decoration-1">
            View resume
          </span>
          <span className="transition-transform duration-200 transform group-hover:rotate-90">
            ↗
          </span>
        </Link>
      </nav> */}

      <div className="flex justify-between items-start">
        <div>
          <div className="flex justify-between mt-3 gap-4 mb-5">
            <div>
              <BlurFade delay={0.0001} inView={true}>
                <h1 className="text-2xl font-medium mb-4">
                  {BaseTemplate.fullName} 👋
                </h1>
              </BlurFade>
              <BlurFade delay={0.0001 * 2} inView={true}>
                <div className="space-y-2 mb-6">
                  <p className="text-base text-zinc-300 flex items-center gap-2">
                    <span>✳</span> {BaseTemplate.location}{" "}
                  </p>
                  <p className="text-base text-zinc-300 flex items-start gap-2 ">
                    <span>💻</span>
                    <div>
                      <span className="lol text-white px-1">
                        Software Engineer | Engineering Reliable Digital
                        Experiences
                      </span>
                    </div>
                  </p>
                </div>
              </BlurFade>
            </div>
          </div>

          <div className="space-y-4 text-base text-zinc-300 leading-relaxed mb-8">
            <p>
              I engineer digital products with a focus on{" "}
              <span className="text-white">
                thoughtful architecture, seamless experiences, and software
                quality
              </span>
              . Working across the frontend and backend, I turn complex
              requirements into functional, scalable applications using{" "}
              <span className="text-white">
                React, React Native, Next.js, TypeScript, Node.js, Express.js,
                and NestJS
              </span>
              .
            </p>
            <p>
              My approach to engineering goes beyond implementation, with a
              growing focus on{" "}
              <span className="text-white">
                Quality Assurance and software testing
              </span>{" "}
              to ensure the products I build are not only functional but
              reliable, resilient, and built to meet real-world expectations.
            </p>
            <p>
              I also write about{" "}
              <span className="text-white">
                FinTech, payments infrastructure, and the technology shaping
                financial services
              </span>{" "}
              on my{" "}
              <a
                href="https://www.linkedin.com/in/sultan-abanikannda-2195a23a3"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline"
              >
                LinkedIn page
              </a>
              .
            </p>
            <p>
              Currently open to freelance projects, software engineering roles
              and collaborations. Let’s build something reliable.
            </p>
          </div>

          {/* social links start */}
          {BaseTemplate.features.SOCIALS_SECTION && (
            <div className="flex items-center gap-4 flex-wrap">
              {Object.entries(UserSocialsData).map(
                ([name, { icon: Icon, url }]) => {
                  let mailtoUrl = null;
                  if (url.includes("@")) {
                    mailtoUrl = `mailto:${url}`;
                  }

                  return (
                    <Link
                      key={url}
                      href={mailtoUrl || url}
                      className="text-zinc-300 hover:text-zinc-100 flex items-center gap-1 group"
                      target="_blank"
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-base underline group-hover:decoration-wavy">
                        {name}
                      </span>
                      <span className="transition-transform duration-200 transform group-hover:rotate-90">
                        ↗
                      </span>
                    </Link>
                  );
                },
              )}
            </div>
          )}

          {/* social links end */}
        </div>
      </div>
    </header>
  );
};
