import { useState, useRef } from 'react'
import { animate } from 'animejs'

const Contact = () => {
    const [status, setStatus] = useState('idle') // idle, loading, success
    const buttonRef = useRef(null)
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })

    const handleSubmit = (e) => {
        e.preventDefault()
        if (status !== 'idle') return

        setStatus('loading')

        // Mock submission
        setTimeout(() => {
            setStatus('success')
            setTimeout(() => {
                setStatus('idle')
                setFormData({ name: '', email: '', message: '' })
            }, 3000)
        }, 2000)
    }

    return (
        <section className="relative bg-slate-950 py-32 px-4 md:px-8">
            <div className="mx-auto max-w-2xl">
                <header className="mb-16 text-center">
                    <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl">Connect</h2>
                    <p className="mt-4 text-slate-400">Let's build something extraordinary together.</p>
                </header>

                <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="grid gap-10 md:grid-cols-2">
                        <HolographicInput
                            label="Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                        <HolographicInput
                            label="Email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>
                    <HolographicInput
                        label="Message"
                        isTextArea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                    />

                    <div className="flex justify-center pt-6">
                        <button
                            ref={buttonRef}
                            type="submit"
                            disabled={status !== 'idle'}
                            className={`group relative flex h-14 w-48 items-center justify-center overflow-hidden rounded-xl border transition-all duration-300 ${status === 'success' ? 'border-emerald-500 bg-emerald-500/10' : 'border-purple-500 bg-purple-500/10 hover:bg-purple-500/20'}`}
                        >
                            <span className={`transition-all duration-300 ${status !== 'idle' ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}>
                                Send Message
                            </span>

                            {/* Loading state */}
                            {status === 'loading' && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-purple-500 border-t-transparent" />
                                </div>
                            )}

                            {/* Success state */}
                            {status === 'success' && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <svg className="h-6 w-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

const HolographicInput = ({ label, isTextArea, ...props }) => {
    const [isFocused, setIsFocused] = useState(false)
    const borderRef = useRef(null)

    const handleFocus = () => {
        setIsFocused(true)
        animate(borderRef.current, {
            width: ['0%', '100%'],
            duration: 400,
            easing: 'easeOutQuad'
        })
    }

    return (
        <div className="relative">
            {isTextArea ? (
                <textarea
                    {...props}
                    onFocus={handleFocus}
                    onBlur={() => setIsFocused(false)}
                    className="w-full bg-transparent py-3 text-slate-100 outline-none transition-all placeholder:text-transparent"
                    placeholder={label}
                    rows={4}
                />
            ) : (
                <input
                    {...props}
                    onFocus={handleFocus}
                    onBlur={() => setIsFocused(false)}
                    className="w-full bg-transparent py-3 text-slate-100 outline-none transition-all placeholder:text-transparent"
                    placeholder={label}
                />
            )}

            {/* Label that floats */}
            <label className={`absolute left-0 transition-all duration-300 pointer-events-none ${isFocused || props.value ? '-top-6 text-xs text-purple-400' : 'top-3 text-slate-400'}`}>
                {label}
            </label>

            {/* Bottom line base */}
            <div className="absolute bottom-0 h-[1px] w-full bg-slate-800" />

            {/* Animated focus line */}
            <div
                ref={borderRef}
                className="absolute bottom-0 left-0 h-[2px] bg-purple-500 shadow-[0_0_10px_#a855f7]"
                style={{ width: '0%' }}
            />
        </div>
    )
}

export default Contact
