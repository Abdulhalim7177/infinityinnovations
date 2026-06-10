import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { 
    Heart, 
    Leaf, 
    Users, 
    Award,
    Target,
    Globe,
    Sparkles,
    CheckCircle2,
    Mail,
    Linkedin,
    Twitter
} from 'lucide-react';
import MarketingFooter from '@/components/marketing-footer';
import MarketingNavbar from '@/components/marketing-navbar';
import { Badge } from '@/components/ui/badge';

interface TeamMember {
    id: number;
    name: string;
    role: string;
    bio: string;
    image_url: string | null;
    linkedin_url: string | null;
    twitter_url: string | null;
    email: string | null;
    display_order: number;
}

interface Partner {
    id: number;
    name: string;
    logo_url: string | null;
    website_url: string | null;
    description: string | null;
    type: 'partner' | 'certification';
}

interface SocialImpactCounter {
    id: number;
    label: string;
    value: number;
    unit: string;
    icon: string;
}

interface AboutPageProps {
    teamMembers: TeamMember[];
    partners: Partner[];
    certifications: Partner[];
}

export default function AboutPage({ teamMembers, partners, certifications }: AboutPageProps) {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    // Social impact stats (these could come from props if you pass them from controller)
    const impactStats = [
        { label: 'Pads Produced', value: '50,000+', icon: Sparkles },
        { label: 'Waste Diverted', value: '25,000kg', icon: Leaf },
        { label: 'Girls Supported', value: '10,000+', icon: Users },
        { label: 'Communities Reached', value: '150+', icon: Globe },
    ];

    return (
        <div className="min-h-screen bg-white text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <Head>
                <title>About Us - Infinity Innovations</title>
                <meta name="description" content="Learn about A.S. Rajah Infinity Innovations. Discover our mission, vision, and the team driving sustainable health solutions in Africa." />
                <meta name="keywords" content="about us, A.S. Rajah, Amina Suleiman Rajah, sustainable health, company profile, Nigeria" />
            </Head>
            <MarketingNavbar />

            {/* Hero Section */}
            <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden pt-20">
                <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-brand-moss/5 blur-[120px] dark:bg-brand-mint/5" />
                
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                    className="mx-auto max-w-4xl px-6 text-center"
                >
                    <motion.div 
                        variants={itemVariants}
                        className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-moss/10 px-4 py-1.5 text-sm font-medium text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint"
                    >
                        <Heart className="h-4 w-4" />
                        Our Story
                    </motion.div>
                    <motion.h1 
                        variants={itemVariants}
                        className="mb-6 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
                    >
                        Building a <span className="text-brand-moss dark:text-brand-mint">Sustainable Future</span>
                    </motion.h1>
                    <motion.p 
                        variants={itemVariants}
                        className="mx-auto max-w-2xl text-lg leading-relaxed opacity-70 sm:text-xl"
                    >
                        We're on a mission to revolutionize health and hygiene in Africa through eco-friendly innovation, community empowerment, and environmental sustainability.
                    </motion.p>
                </motion.div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-24 lg:py-32">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="grid gap-12 lg:grid-cols-2">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="rounded-3xl bg-brand-moss/5 p-8 lg:p-12 dark:bg-brand-mint/5"
                        >
                            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-moss text-white dark:bg-brand-mint dark:text-black">
                                <Target className="h-8 w-8" />
                            </div>
                            <h2 className="mb-4 text-3xl font-bold">Our Mission</h2>
                            <p className="text-lg leading-relaxed opacity-80">
                                To design, produce and distribute high-quality reusable menstrual health products that address menstrual poverty, promote dignity and hygiene, reduce environmental waste and create inclusive economic opportunities through community-based production and sustainable supply chains.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="rounded-3xl bg-brand-moss/5 p-8 lg:p-12 dark:bg-brand-mint/5"
                        >
                            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-moss text-white dark:bg-brand-mint dark:text-black">
                                <Sparkles className="h-8 w-8" />
                            </div>
                            <h2 className="mb-4 text-3xl font-bold">Our Vision</h2>
                            <p className="text-lg leading-relaxed opacity-80">
                                To become a leading African social enterprise providing innovative, affordable and sustainable health and hygiene solutions that empower women and girls, improve well-being and promote environmental sustainability.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Impact Stats Section */}
            <section className="bg-brand-moss py-24 text-white dark:bg-[#161615]">
                <div className="mx-auto max-w-7xl px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16 text-center"
                    >
                        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Our Impact</h2>
                        <p className="mx-auto max-w-2xl text-lg opacity-80">
                            Real numbers, real change. Here's how we're making a difference.
                        </p>
                    </motion.div>

                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {impactStats.map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-center"
                                >
                                    <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                                        <Icon className="h-8 w-8" />
                                    </div>
                                    <div className="mb-2 text-4xl font-extrabold">{stat.value}</div>
                                    <div className="text-sm font-medium uppercase tracking-wider opacity-80">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="py-24 lg:py-32">
                <div className="mx-auto max-w-7xl px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16 text-center"
                    >
                        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Our Core Values</h2>
                        <p className="mx-auto max-w-2xl opacity-60">
                            The principles that guide everything we do.
                        </p>
                    </motion.div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                title: 'Innovation',
                                description: 'We use practical, locally relevant and research-informed approaches to solve health and hygiene challenges.',
                                icon: Sparkles,
                            },
                            {
                                title: 'Sustainability',
                                description: 'We prioritise reusable, eco-friendly and plant-based materials that reduce waste.',
                                icon: Leaf,
                            },
                            {
                                title: 'Quality',
                                description: 'We are committed to comfort, absorbency, leak protection and user safety.',
                                icon: CheckCircle2,
                            },
                            {
                                title: 'Women\'s Empowerment',
                                description: 'We support women and girls through menstrual health education, product access and livelihood opportunities.',
                                icon: Users,
                            },
                            {
                                title: 'Social Impact',
                                description: 'We focus on underserved communities where access to affordable menstrual products remains limited.',
                                icon: Heart,
                            }
                        ].map((value, index) => {
                            const Icon = value.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="rounded-2xl border border-neutral-100 bg-white p-8 dark:border-neutral-800 dark:bg-[#161615]"
                                >
                                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-moss/10 text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="mb-3 text-xl font-bold">{value.title}</h3>
                                    <p className="leading-relaxed opacity-70">{value.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            {teamMembers.length > 0 && (
                <section className="bg-neutral-50 py-24 dark:bg-neutral-900/30 lg:py-32">
                    <div className="mx-auto max-w-7xl px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-16 text-center"
                        >
                            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Meet Our Team</h2>
                            <p className="mx-auto max-w-2xl opacity-60">
                                The passionate people driving our mission forward.
                            </p>
                        </motion.div>

                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {teamMembers.map((member, index) => (
                                <motion.div
                                    key={member.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group rounded-3xl border border-neutral-100 bg-white p-8 text-center dark:border-neutral-800 dark:bg-[#161615]"
                                >
                                    <div className="mb-6 overflow-hidden rounded-2xl">
                                        {member.image_url ? (
                                            <img
                                                src={member.image_url}
                                                alt={member.name}
                                                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="flex aspect-square w-full items-center justify-center bg-brand-moss/10 text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint">
                                                <Users className="h-16 w-16" />
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="mb-2 text-xl font-bold">{member.name}</h3>
                                    <p className="mb-4 text-sm font-medium text-brand-moss dark:text-brand-mint">
                                        {member.role}
                                    </p>
                                    <p className="mb-6 text-sm leading-relaxed opacity-70">{member.bio}</p>
                                    
                                    {/* Social Links */}
                                    <div className="flex justify-center gap-3">
                                        {member.email && (
                                            <a
                                                href={`mailto:${member.email}`}
                                                className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-brand-moss hover:text-white dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-brand-mint dark:hover:text-black"
                                                aria-label="Email"
                                            >
                                                <Mail className="h-4 w-4" />
                                            </a>
                                        )}
                                        {member.linkedin_url && (
                                            <a
                                                href={member.linkedin_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-brand-moss hover:text-white dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-brand-mint dark:hover:text-black"
                                                aria-label="LinkedIn"
                                            >
                                                <Linkedin className="h-4 w-4" />
                                            </a>
                                        )}
                                        {member.twitter_url && (
                                            <a
                                                href={member.twitter_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-brand-moss hover:text-white dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-brand-mint dark:hover:text-black"
                                                aria-label="Twitter"
                                            >
                                                <Twitter className="h-4 w-4" />
                                            </a>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Partners & Certifications Section */}
            {(partners.length > 0 || certifications.length > 0) && (
                <section className="py-24 lg:py-32">
                    <div className="mx-auto max-w-7xl px-6">
                        {/* Partners */}
                        {partners.length > 0 && (
                            <div className="mb-20">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="mb-12 text-center"
                                >
                                    <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Our Partners</h2>
                                    <p className="mx-auto max-w-2xl opacity-60">
                                        Working together to create lasting impact.
                                    </p>
                                </motion.div>

                                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                                    {partners.map((partner, index) => (
                                        <motion.div
                                            key={partner.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            {partner.website_url ? (
                                                <a
                                                    href={partner.website_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex h-32 items-center justify-center rounded-2xl border border-neutral-100 bg-white p-6 transition-all hover:shadow-lg dark:border-neutral-800 dark:bg-[#161615]"
                                                >
                                                    {partner.logo_url ? (
                                                        <img
                                                            src={partner.logo_url}
                                                            alt={partner.name}
                                                            className="max-h-full max-w-full object-contain"
                                                        />
                                                    ) : (
                                                        <span className="text-center font-bold">{partner.name}</span>
                                                    )}
                                                </a>
                                            ) : (
                                                <div className="flex h-32 items-center justify-center rounded-2xl border border-neutral-100 bg-white p-6 dark:border-neutral-800 dark:bg-[#161615]">
                                                    {partner.logo_url ? (
                                                        <img
                                                            src={partner.logo_url}
                                                            alt={partner.name}
                                                            className="max-h-full max-w-full object-contain"
                                                        />
                                                    ) : (
                                                        <span className="text-center font-bold">{partner.name}</span>
                                                    )}
                                                </div>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Certifications */}
                        {certifications.length > 0 && (
                            <div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="mb-12 text-center"
                                >
                                    <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Certifications & Awards</h2>
                                    <p className="mx-auto max-w-2xl opacity-60">
                                        Recognized for our commitment to quality and sustainability.
                                    </p>
                                </motion.div>

                                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                                    {certifications.map((cert, index) => (
                                        <motion.div
                                            key={cert.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex flex-col items-center text-center"
                                        >
                                            <div className="mb-4 flex h-32 w-32 items-center justify-center rounded-2xl border border-neutral-100 bg-white p-4 dark:border-neutral-800 dark:bg-[#161615]">
                                                {cert.logo_url ? (
                                                    <img
                                                        src={cert.logo_url}
                                                        alt={cert.name}
                                                        className="max-h-full max-w-full object-contain"
                                                    />
                                                ) : (
                                                    <Award className="h-12 w-12 text-brand-moss dark:text-brand-mint" />
                                                )}
                                            </div>
                                            <h3 className="font-bold">{cert.name}</h3>
                                            {cert.description && (
                                                <p className="mt-2 text-sm opacity-60">{cert.description}</p>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* CTA Section */}
            <section className="mx-auto max-w-7xl px-6 pb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-[2.5rem] bg-brand-moss py-20 px-8 text-center text-white dark:bg-brand-terracotta"
                >
                    <div className="absolute top-0 left-0 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
                    <div className="absolute bottom-0 right-0 h-48 w-48 translate-x-1/2 translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
                    
                    <div className="relative z-10">
                        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Join Our Mission</h2>
                        <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
                            Every purchase supports sustainable innovation and community empowerment. Be part of the change.
                        </p>
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-brand-moss transition-all hover:scale-105 active:scale-95 dark:text-brand-terracotta"
                        >
                            Shop Our Products
                            <Sparkles className="h-5 w-5" />
                        </Link>
                    </div>
                </motion.div>
            </section>

            <MarketingFooter />
        </div>
    );
}
