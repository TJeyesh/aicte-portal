import { ArrowRight, BookOpen, FileCheck, Shield, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="relative overflow-hidden">
            {/* Background Gradient Blob */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand/20 rounded-full blur-[120px] -z-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6"
                >
                    Transforming Education with <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-brand-light">
                        Innovation & Technology
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg md:text-xl text-brand-text-muted max-w-2xl mx-auto mb-10"
                >
                    Empowering the future of technical education. Access resources, verify documents, and explore the next generation of learning tools.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-col sm:flex-row justify-center gap-4"
                >
                    <Link
                        to="/documents"
                        className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-brand text-black font-semibold hover:bg-brand-light transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(28,231,131,0.3)]"
                    >
                        Access Documents <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                    <button className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-brand/30 text-white font-semibold hover:bg-brand/10 transition-all">
                        Learn More
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="p-6 rounded-2xl bg-brand-surface border border-white/5 hover:border-brand/30 transition-colors group"
    >
        <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center mb-4 group-hover:bg-brand/20 transition-colors">
            <Icon className="w-6 h-6 text-brand" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-brand-text-muted">{description}</p>
    </motion.div>
);

const Features = () => {
    const features = [
        {
            icon: BookOpen,
            title: "Digital Library",
            description: "Access a vast collection of technical resources and journals instantly."
        },
        {
            icon: FileCheck,
            title: "Instant Verification",
            description: "Secure and real-time verification of educational documents and certificates."
        },
        {
            icon: Users,
            title: "Student Connect",
            description: "Bridge the gap between institutions and industry leaders seamlessly."
        },
        {
            icon: Shield,
            title: "Secure Portal",
            description: "Enterprise-grade security protecting your sensitive academic data."
        }
    ];

    return (
        <section className="py-20 bg-black/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white mb-4">Why Choose AICTE Portal?</h2>
                    <p className="text-brand-text-muted">Streamlining technical education administration across the nation.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} delay={index * 0.1} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const Home = () => {
    return (
        <>
            <Hero />
            <Features />
        </>
    );
};

export default Home;
