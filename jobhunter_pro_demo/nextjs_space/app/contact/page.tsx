
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/landing/footer'
import { ContactForm } from '@/components/contact/contact-form'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact - JobHunter Pro',
  description: 'Get in touch with the JobHunter Pro team - Send feedback, questions, or suggestions',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Contact Us
            </h1>
            <p className="text-xl text-gray-600">
              Have questions or feedback? We'd love to hear from you.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
      <Footer />
    </main>
  )
}
