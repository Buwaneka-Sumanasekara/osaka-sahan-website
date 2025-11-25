import { SEO } from '@/components/atoms/SEO';

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about our mission to revolutionize web development with atomic design principles. Discover our team, values, and commitment to excellence."
        keywords="about us, company, team, atomic design, web development"
        canonicalUrl="/about"
      />

      <main className="flex-1">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
            <p className="text-xl text-muted-foreground">
              We're passionate about building better web applications through atomic design principles.
            </p>
          </header>

          <section className="prose prose-invert max-w-none space-y-6">
            <div className="bg-card border border-border rounded-lg p-8">
              <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
              <p className="text-muted-foreground">
                To empower developers with the tools and methodologies needed to create
                scalable, maintainable, and beautiful web applications. We believe in the
                power of atomic design to transform how teams build and maintain their
                digital products.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8">
              <h2 className="text-2xl font-semibold mb-4">Our Approach</h2>
              <p className="text-muted-foreground mb-4">
                We follow the atomic design methodology, breaking down interfaces into
                fundamental building blocks:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span><strong>Atoms:</strong> Basic building blocks like buttons and inputs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span><strong>Molecules:</strong> Simple component groups</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span><strong>Organisms:</strong> Complex, reusable components</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span><strong>Templates:</strong> Page-level layouts</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span><strong>Pages:</strong> Complete, content-filled instances</span>
                </li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-8">
              <h2 className="text-2xl font-semibold mb-4">Our Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2 text-primary">Quality First</h3>
                  <p className="text-sm text-muted-foreground">
                    We never compromise on code quality or user experience.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-primary">Innovation</h3>
                  <p className="text-sm text-muted-foreground">
                    Constantly exploring new technologies and methodologies.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-primary">Collaboration</h3>
                  <p className="text-sm text-muted-foreground">
                    Working together to achieve exceptional results.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-primary">Accessibility</h3>
                  <p className="text-sm text-muted-foreground">
                    Building inclusive experiences for everyone.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
