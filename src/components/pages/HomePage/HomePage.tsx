import { SEO } from '@/components/atoms/SEO';
import { Button } from '@/components/atoms/Button';
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <>
      <SEO
        title="Home"
        description="Welcome to Atomic React App - A modern web application built with React, TypeScript, and Atomic Design principles. Discover our innovative solutions and services."
        keywords="react, typescript, atomic design, web development, modern web app"
        canonicalUrl="/"
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/10 to-transparent" />
          <div className="max-w-7xl mx-auto relative">
            <div className="text-center space-y-8">
              <h1 className="text-5xl md:text-7xl font-bold">
                <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Build Amazing
                </span>
                <br />
                <span className="text-foreground">Web Applications</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
                Create scalable, maintainable applications using atomic design principles
                with React, TypeScript, and modern best practices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="lg" asChild>
                  <Link to="/services">Explore Services</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Why Choose Atomic Design?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <article
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-2xl">{feature.icon}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of developers building better applications
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}

const features = [
  {
    icon: '🧩',
    title: 'Modular Components',
    description: 'Build reusable components that can be combined to create complex interfaces.',
  },
  {
    icon: '⚡',
    title: 'Performance Optimized',
    description: 'Fast loading times and smooth interactions for the best user experience.',
  },
  {
    icon: '🎨',
    title: 'Beautiful Design',
    description: 'Modern, accessible designs that work seamlessly across all devices.',
  },
];
