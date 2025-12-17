import { useEffect, useRef, useState } from 'react';
import { Mail, Mic2, AlertCircle, Check, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import HCaptcha from '@hcaptcha/react-hcaptcha';

import { useEmail } from '@/app/hooks/use-email';
import { emailSchema } from '@/app/schemas/email.schema';

const ContactSection = () => {
    const { status, sendEmail, resetStatus, error } = useEmail();

    const captchaRef = useRef<HCaptcha>(null);
    const hcaptchaSiteKey = import.meta.env.VITE_HCAPTCHA_SITE_KEY;

    const [formState, setFormState] = useState({
        name: "",
        contact: "",
        message: "",
    });
    const [formErrors, setFormErrors] = useState({
        name: "",
        contact: "",
        message: "",
    });


    useEffect(() => {
        let timer;
        if (status === 'success') {
            timer = setTimeout(() => {
                resetStatus();
            }, 4000);
        }

        return () => {
            if (timer) {
                clearTimeout(timer);
            }
        };
    }, [status, resetStatus])

    useEffect(() => {
        if (status === 'error' || status === 'success') {
            captchaRef.current?.resetCaptcha();
        }
    }, [status]);

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const isNameValid = !!formState.name;
        const isContactValid = !!formState.contact;
        const isMessageValid = !!formState.message;

        if (!isNameValid || !isContactValid || !isMessageValid) return;

        if (status === 'sending') return;

        captchaRef.current?.execute();
    };

    const handleCaptchaVerify = async (token: string) => {
        const parsed = emailSchema.safeParse({
            ...formState,
            hcaptcha_token: token,
        });

        if (!parsed.success) {
            const fieldErrors = parsed.error.flatten().fieldErrors;

            setFormErrors({
                name: fieldErrors.name?.[0] || '',
                contact: fieldErrors.contact?.[0] || '',
                message: fieldErrors.message?.[0] || '',
            });

            return;
        }

        await sendEmail(parsed.data);
    };

    const validateField = (name: string, value: string) => {
        let error = "";
        if (!value.trim()) {
            error = "Campo obrigatório";
        } else if (name === "contact" && value.length < 5) {
            error = "Email ou telefone inválido";
        }

        setFormErrors((prev) => ({ ...prev, [name]: error }));
        return error === "";
    };

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormState((prev) => ({ ...prev, [name]: value }));
        validateField(name, value);
    };

    return (
        <section
            id="contato"
            className="py-24 bg-[#111] relative border-t border-neutral-800"
        >
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12">
                    <div className="md:w-1/3">
                        <h2 className="text-5xl font-rock text-white uppercase leading-none mb-6">
                            Contrate
                            <br />
                            <span className="text-red-700">O Show</span>
                        </h2>
                        <p className="text-neutral-300 font-roboto text-lg mb-8 tracking-wide">
                            Disponível para festivais, casas de show e eventos privados em
                            todo o Brasil.
                        </p>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-white hover:text-red-500 transition-colors cursor-pointer group">
                                <div className="bg-neutral-800 p-3 rounded-full group-hover:bg-white group-hover:text-black transition-colors">
                                    <Mail size={24} />
                                </div>
                                <span className="font-oswald tracking-wide text-lg">
                                    CONTATO@MEDIA6.COM.BR
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-white hover:text-red-500 transition-colors cursor-pointer group">
                                <div className="bg-neutral-800 p-3 rounded-full group-hover:bg-white group-hover:text-black transition-colors">
                                    <Mic2 size={24} />
                                </div>
                                <span className="font-oswald tracking-wide text-lg">
                                    (11) 9999-9999
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 mt-8 opacity-80 hover:opacity-100 transition-opacity cursor-pointer">
                            <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center text-black font-bold border-4 border-red-600 shadow-lg text-xl overflow-hidden">
                                <img
                                    src="/sponsor.jpg"
                                    alt="W.A Produções Logo"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <h4 className="font-oswald text-white text-xl tracking-wide uppercase text-red-500">
                                    W.A Produções
                                </h4>
                                <span className="text-xs font-mono text-neutral-400 uppercase block">
                                    E Eventos
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-2/3 bg-[#0a0a0a] p-8 md:p-10 border border-neutral-800 relative overflow-hidden min-h-[450px] shadow-2xl">
                        <AnimatePresence mode="wait">
                            {(status === "idle" || status === "sending") && (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    onSubmit={handleFormSubmit}
                                    className="space-y-8 relative z-10"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-3">
                                            <label className="text-sm font-bold font-roboto text-neutral-400 uppercase flex justify-between items-center">
                                                Nome
                                                {formErrors.name ? (
                                                    <span className="text-red-600 flex items-center gap-1 animate-pulse">
                                                        <AlertCircle size={14} /> {formErrors.name}
                                                    </span>
                                                ) : (
                                                    formState.name.length > 0 && (
                                                        <span className="text-green-600 flex items-center gap-1">
                                                            <Check size={14} /> OK
                                                        </span>
                                                    )
                                                )}
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formState.name}
                                                onChange={handleInputChange}
                                                className={`w-full bg-[#151515] border-2 ${formErrors.name
                                                    ? "border-red-600"
                                                    : formState.name.length > 0
                                                        ? "border-green-600/50"
                                                        : "border-neutral-700 focus:border-white"
                                                    } text-white p-4 font-roboto text-lg outline-none transition-colors rounded-sm`}
                                                placeholder="Seu nome"
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-sm font-bold font-roboto text-neutral-400 uppercase flex justify-between items-center">
                                                Email / Telefone
                                                {formErrors.contact ? (
                                                    <span className="text-red-600 flex items-center gap-1 animate-pulse">
                                                        <AlertCircle size={14} /> {formErrors.contact}
                                                    </span>
                                                ) : (
                                                    formState.contact.length >= 5 && (
                                                        <span className="text-green-600 flex items-center gap-1">
                                                            <Check size={14} /> OK
                                                        </span>
                                                    )
                                                )}
                                            </label>
                                            <input
                                                type="text"
                                                name="contact"
                                                value={formState.contact}
                                                onChange={handleInputChange}
                                                className={`w-full bg-[#151515] border-2 ${formErrors.contact
                                                    ? "border-red-600"
                                                    : formState.contact.length >= 5
                                                        ? "border-green-600/50"
                                                        : formState.contact.length > 0
                                                            ? "border-red-600"
                                                            : "border-neutral-700 focus:border-white"
                                                    } text-white p-4 font-roboto text-lg outline-none transition-colors rounded-sm`}
                                                placeholder="Seu contato"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-sm font-bold font-roboto text-neutral-400 uppercase flex justify-between items-center">
                                            Mensagem
                                            {formErrors.message ? (
                                                <span className="text-red-600 flex items-center gap-1 animate-pulse">
                                                    <AlertCircle size={14} /> {formErrors.message}
                                                </span>
                                            ) : (
                                                formState.message.length > 0 && (
                                                    <span className="text-green-600 flex items-center gap-1">
                                                        <Check size={14} /> OK
                                                    </span>
                                                )
                                            )}
                                        </label>
                                        <textarea
                                            rows={4}
                                            name="message"
                                            value={formState.message}
                                            onChange={handleInputChange}
                                            className={`w-full bg-[#151515] border-2 ${formErrors.message
                                                ? "border-red-600"
                                                : formState.message.length > 0
                                                    ? "border-green-600/50"
                                                    : "border-neutral-700 focus:border-white"
                                                } text-white p-4 font-roboto text-lg outline-none transition-colors rounded-sm`}
                                            placeholder="Como podemos ajudar?"
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={status === "sending"}
                                        className="w-full btn bg-red-600 text-white font-oswald font-bold py-5 uppercase tracking-[0.2em] text-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-3 rounded-sm"
                                    >
                                        {status === "sending" ? (
                                            <>
                                                <span className="w-3 h-3 bg-black rounded-full animate-bounce"></span>
                                                <span
                                                    className="w-3 h-3 bg-black rounded-full animate-bounce"
                                                    style={{ animationDelay: "0.1s" }}
                                                ></span>
                                                <span
                                                    className="w-3 h-3 bg-black rounded-full animate-bounce"
                                                    style={{ animationDelay: "0.2s" }}
                                                ></span>
                                            </>
                                        ) : (
                                            "Enviar Proposta"
                                        )}
                                    </button>
                                    <HCaptcha
                                        sitekey={hcaptchaSiteKey}
                                        size="invisible"
                                        ref={captchaRef}
                                        onVerify={handleCaptchaVerify}
                                    />
                                </motion.form>
                            )}
                            {status === "success" && (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 flex flex-col items-center justify-center bg-[#0d0d0d] z-20 text-center p-4"
                                >
                                    <div className="relative flex items-center justify-center mb-8">
                                        {[0, 0.6].map((delay, index) => (
                                            <motion.div
                                                key={`pulse-${index}`}
                                                initial={{ scale: 0.8, opacity: 0.8 }}
                                                animate={{ scale: 4, opacity: 0 }}
                                                transition={{
                                                    duration: 1.8,
                                                    repeat: Infinity,
                                                    delay: delay,
                                                    ease: "easeInOut"
                                                }}
                                                className="absolute w-20 h-20 border-2 border-red-600/50 rounded-full"
                                            />
                                        ))}

                                        <motion.div
                                            animate={{ x: [0, 0.5, 0, -0.5, 0], scale: [1, 1.01, 1] }}
                                            transition={{ duration: 0.2, repeat: Infinity, repeatType: "reverse" }}
                                            className="w-24 h-24 bg-black rounded-full flex items-center justify-center relative z-10 
                                                        border-4 border-green-700 
                                                        shadow-[0_0_20px_rgba(0,255,0,0.4)]"
                                        >
                                            <Check size={48} className='text-green-500' />
                                        </motion.div>
                                    </div>
                                    <motion.h3
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="text-4xl font-oswald text-white uppercase tracking-widest mb-2"
                                    >
                                        SINAL DE CONTATO ENVIADO
                                    </motion.h3>
                                    <motion.div
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ delay: 0.4 }}
                                        className="h-1 w-40 bg-green-600 mb-6 origin-center"
                                    />
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.6 }}
                                        className="font-mono text-lg text-neutral-400 uppercase"
                                    >
                                        ENTRAREMOS EM CONTATO EM BREVE.
                                    </motion.p>
                                </motion.div>
                            )}
                            {status === "error" && (
                                <motion.div
                                    key="error"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 flex flex-col items-center justify-center bg-[#0d0d0d] z-20 text-center p-4"
                                >
                                    <AlertCircle size={64} className="text-red-500 mb-6" />

                                    <motion.h3
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="text-4xl font-oswald text-white uppercase tracking-widest mb-2 text-red-500"
                                    >
                                        FALHA NO ENVIO
                                    </motion.h3>

                                    <motion.div
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ delay: 0.4 }}
                                        className="h-1 w-40 bg-red-600 mb-6 origin-center"
                                    />

                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.6 }}
                                        className="font-mono text-lg text-neutral-400 mb-8 max-w-sm"
                                    >
                                        Houve um erro: **{error || 'Erro desconhecido'}**. Por favor, tente novamente.
                                    </motion.p>
                                    <motion.button
                                        onClick={resetStatus}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.8 }}
                                        className="btn bg-white text-black font-oswald font-bold py-3 px-8 uppercase tracking-[0.1em] text-lg transition-all hover:bg-red-600 hover:text-white flex justify-center items-center gap-3 rounded-sm"
                                    >
                                        <RotateCcw size={20} /> Tentar Novamente
                                    </motion.button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;