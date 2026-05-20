import { Head, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { 
    Mail, 
    Phone, 
    MapPin,
    Send,
    MessageCircle,
    Clock,
    CheckCircle2
} from 'lucide-react';
import { FormEventHandler } from 'react';
import MarketingFooter from '@/components/marketing-footer';
import MarketingNavbar from '@/components/marketing-navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { socialLinks } from '@/lib/whatsapp';

export default function ContactPage() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        subject: 'general_enquiry',
        message: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => {
                reset();
            },
        });
    };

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

    const contactInfo = [
        {
            icon: Mail,
            title: 'Email Us',
            details: [socialLinks.email.info, socialLinks.email.founder],
            action: `mailto:${socialLinks.email.info}`,
        },
        {
            icon: Phone,
            title: 'Call Us',
            details: ['+234 809 446 0001'],
            action: 'tel:+2348094460001',
        },
        {
            icon: MessageCircle,
            title: 'WhatsApp',
            details: ['Chat with us instantly'],
            action: socialLinks.whatsapp,
        },
        {
            icon: Clock,
            title: 'Business Hours',
            details: ['Mon - Fri: 9AM - 6PM', 'Sat: 10AM - 4PM'],
            action: null,
        },
    ];

    const subjectOptions = [
        { value: 'general_enquiry', label: 'General Enquiry' },
        { value: 'order_support', label: 'Order Support' },
        { value: 'partnership', label: 'Partnership Opportunity' },
        { value: 'press', label: 'Press & Media' },
        { value: 'wholesale', label: 'Wholesale Inquiry' },
        { value: 'other', label: 'Other' },
    ];

    return (
        <div className="min-h-screen bg-white text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <Head title="Contact Us - Infinity Innovations" />

            <MarketingNavbar />

            {/* Hero Section */}
            <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden pt-20">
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
                        <MessageCircle className="h-4 w-4" />
                        Get in Touch
                    </motion.div>
                    <motion.h1 
                        variants={itemVariants}
                        className="mb-6 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
                    >
                        We'd Love to <span className="text-brand-moss dark:text-brand-mint">Hear From You</span>
                    </motion.h1>
                    <motion.p 
                        variants={itemVariants}
                        className="mx-auto max-w-2xl text-lg leading-relaxed opacity-70 sm:text-xl"
                    >
                        Have questions about our products? Need support? Want to partner with us? We're here to help.
                    </motion.p>
                </motion.div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-16">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {contactInfo.map((info, index) => {
                            const Icon = info.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="rounded-2xl border border-neutral-100 bg-white p-6 text-center dark:border-neutral-800 dark:bg-[#161615]"
                                >
                                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-moss/10 text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="mb-2 font-bold">{info.title}</h3>
                                    {info.details.map((detail, i) => (
                                        <p key={i} className="text-sm opacity-70">
                                            {detail}
                                        </p>
                                    ))}
                                    {info.action && (
                                        <a
                                            href={info.action}
                                            target={info.action.startsWith('http') ? '_blank' : undefined}
                                            rel={info.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                                            className="mt-4 inline-block text-sm font-medium text-brand-moss hover:underline dark:text-brand-mint"
                                        >
                                            {info.icon === MessageCircle ? 'Chat Now' : 'Contact'}
                                        </a>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="py-24 lg:py-32">
                <div className="mx-auto max-w-4xl px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 text-center"
                    >
                        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Send Us a Message</h2>
                        <p className="opacity-60">
                            Fill out the form below and we'll get back to you within 24 hours.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="rounded-3xl border border-neutral-100 bg-white p-8 dark:border-neutral-800 dark:bg-[#161615] lg:p-12"
                    >
                        <form onSubmit={submit} className="space-y-6">
                            {/* Name */}
                            <div>
                                <Label htmlFor="name">Full Name *</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="John Doe"
                                    className="mt-2"
                                    required
                                />
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                                )}
                            </div>

                            {/* Email & Phone */}
                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="email">Email Address *</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="john@example.com"
                                        className="mt-2"
                                        required
                                    />
                                    {errors.email && (
                                        <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input
                                        id="phone"
                                        type="tel"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        placeholder="+234 800 000 0000"
                                        className="mt-2"
                                    />
                                    {errors.phone && (
                                        <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                                    )}
                                </div>
                            </div>

                            {/* Subject */}
                            <div>
                                <Label htmlFor="subject">Subject *</Label>
                                <Select
                                    value={data.subject}
                                    onValueChange={(value) => setData('subject', value)}
                                >
                                    <SelectTrigger className="mt-2">
                                        <SelectValue placeholder="Select a subject" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {subjectOptions.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.subject && (
                                    <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
                                )}
                            </div>

                            {/* Message */}
                            <div>
                                <Label htmlFor="message">Message *</Label>
                                <Textarea
                                    id="message"
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Tell us how we can help you..."
                                    rows={6}
                                    className="mt-2"
                                    required
                                />
                                {errors.message && (
                                    <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-full bg-brand-moss py-6 text-lg font-bold hover:bg-brand-moss/90 dark:bg-brand-mint dark:text-black"
                            >
                                {processing ? (
                                    'Sending...'
                                ) : (
                                    <>
                                        <Send className="mr-2 h-5 w-5" />
                                        Send Message
                                    </>
                                )}
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="bg-neutral-50 py-24 dark:bg-neutral-900/30 lg:py-32">
                <div className="mx-auto max-w-4xl px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 text-center"
                    >
                        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Quick Answers</h2>
                        <p className="opacity-60">
                            Common questions we receive from our customers.
                        </p>
                    </motion.div>

                    <div className="space-y-6">
                        {[
                            {
                                question: 'How long does shipping take?',
                                answer: 'We typically process orders within 1-2 business days. Delivery within Lagos takes 2-3 days, while other states may take 3-7 days depending on location.',
                            },
                            {
                                question: 'Do you offer wholesale pricing?',
                                answer: 'Yes! We offer competitive wholesale pricing for bulk orders. Please select "Wholesale Inquiry" in the contact form above or email us directly.',
                            },
                            {
                                question: 'What is your return policy?',
                                answer: 'We accept returns within 14 days of delivery for unopened products. Please contact our support team to initiate a return.',
                            },
                            {
                                question: 'Are your products safe and certified?',
                                answer: 'Absolutely! All our products meet international safety standards and are certified by relevant regulatory bodies. We prioritize your health and safety.',
                            },
                        ].map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="rounded-2xl border border-neutral-100 bg-white p-6 dark:border-neutral-800 dark:bg-[#161615]"
                            >
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-moss/10 text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint">
                                            <CheckCircle2 className="h-5 w-5" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="mb-2 font-bold">{faq.question}</h3>
                                        <p className="text-sm leading-relaxed opacity-70">{faq.answer}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <MarketingFooter />
        </div>
    );
}
