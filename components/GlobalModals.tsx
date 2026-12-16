'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Heart, MapPin, Trash2, X } from 'lucide-react';
import { useAppState } from '@/components/AppStateProvider';
import { SafeImage } from '@/components/SafeImage';
import { DUBAI_COMMUNITIES, PROPERTIES, formatAed } from '@/lib/data';
import { useForm, FormProvider, useFormContext, FieldErrors } from "react-hook-form"
import { z as zod } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast';
import { FieldError } from '@/Helper/FieldError';

const SearchSchema = zod
  .object({
    email: zod.string().min(1, 'Email is required!')
      .email('Enter a valid email address'),
    password: zod.string().min(1, 'Password is required!')
  })

type SearchFormValues = zod.infer<typeof SearchSchema>


export function GlobalModals() {
  const {
    shortlistIds,
    toggleShortlist,
    shortlistOpen,
    setShortlistOpen,
    listPropertyOpen,
    setListPropertyOpen,
    signInOpen,
    setSignInOpen,
    contactOpen,
    setContactOpen,
    refreshUser,
    isAuthenticated,
    user,
    logout
  } = useAppState();

  const [listSubmitted, setListSubmitted] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [signInName, setSignInName] = useState('');
  const [signInEmail, setSignInEmail] = useState('');
  const [loading, setLoading] = useState(false)

  const shortlistedProperties = PROPERTIES.filter((p) =>
    shortlistIds.some(
      (item) => item.userId === user?.id && item.propertyId === p.id
    )
  );

  const router = useRouter()

  const initialValues = {
    email: 'admin@gmail.com',
    password: 'SriLanka@123'
  }

  const methods = useForm<SearchFormValues>({
    defaultValues: initialValues,
    resolver: zodResolver(SearchSchema),
  });

  const { handleSubmit, reset, setValue, getValues, watch, register, formState: { errors } } = methods;

  const onInvalid = (errors: FieldErrors<SearchFormValues>) => {
    console.log('Validation errors:', errors)
  }

  const onSubmit = async (data: SearchFormValues) => {
    try {
      setLoading(true)

      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'same-origin',
        body: JSON.stringify(data)
      })

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message);
        return;
      }

      console.log('result', result)
      reset(initialValues);
      setSignInOpen(false)
      await refreshUser();
      toast.success('Login successful!');
      setLoading(false)
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Something went wrong!');
    } finally {
      setLoading(false);
    }
  }

  const logoutHandler = async () => {
    try {
      await logout()
      toast.success('Logout Successful!')
      router.refresh()
    } catch (err) {
      toast.error('Something went wrong!')
    }
  }

  return (
    <>
      {/* Shortlist Slide-over Drawer */}
      <AnimatePresence>
        {shortlistOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setShortlistOpen(false)}
              className="fixed inset-0 bg-primary-deep/60"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Shortlisted Residences"
              className="relative z-10 w-full max-w-md bg-surface border-l border-border-soft h-full flex flex-col hero-panel-shadow"
            >
              <div className="p-6 border-b border-border-soft flex items-center justify-between gap-4">
                <div>
                  <span className="font-label text-label-sm uppercase text-accent-dark">
                    Private Shortlist
                  </span>
                  <h2 className="font-headline text-headline-sm text-primary">
                    Saved Residences ({shortlistedProperties.length})
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close shortlist drawer"
                  onClick={() => setShortlistOpen(false)}
                  className="w-9 h-9 rounded-full border border-border-soft flex items-center justify-center text-primary hover:bg-surface-ivory"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
                {shortlistedProperties.length === 0 ? (
                  <div className="my-auto text-center flex flex-col items-center gap-4 py-10">
                    <span className="w-12 h-12 rounded-full bg-surface-ivory border border-border-soft flex items-center justify-center text-accent-dark">
                      <Heart className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-headline text-headline-sm text-primary">
                        Your shortlist is empty
                      </h3>
                      <p className="font-body text-body-md text-text-subtle max-w-xs">
                        Save residences across Dubai to compare pricing, layouts, and arrange private viewings.
                      </p>
                    </div>
                    <Link
                      href="/properties"
                      onClick={() => setShortlistOpen(false)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
                    >
                      <span>Explore Properties</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                ) : (
                  shortlistedProperties.map((property) => (
                    <div
                      key={property.id}
                      className="flex gap-4 p-3 rounded-md border border-border-soft bg-surface-ivory/50"
                    >
                      <Link
                        href={`/properties/${property.slug}`}
                        onClick={() => setShortlistOpen(false)}
                        className="relative w-24 h-20 rounded-sm overflow-hidden shrink-0 bg-surface-muted"
                      >
                        <SafeImage
                          src={property.image}
                          alt={property.imageAlt}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        <Link
                          href={`/properties/${property.slug}`}
                          onClick={() => setShortlistOpen(false)}
                          className="font-headline text-base font-medium text-primary hover:text-accent-dark truncate"
                        >
                          {property.title}
                        </Link>
                        <span className="font-body text-xs text-text-subtle inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" aria-hidden="true" />
                          {property.community}
                        </span>
                        <div className="flex items-center justify-between gap-2 mt-auto pt-1">
                          <span className="font-title text-sm font-semibold text-primary tabular-nums">
                            {formatAed(property.salePrice)}
                          </span>
                          <button
                            type="button"
                            aria-label={`Remove ${property.title} from shortlist`}
                            onClick={() => toggleShortlist(property.id)}
                            className="p-1.5 rounded text-text-subtle hover:text-error transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {shortlistedProperties.length > 0 && (
                <div className="p-6 border-t border-border-soft bg-surface-ivory flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShortlistOpen(false);
                      setContactOpen(true);
                    }}
                    className="w-full px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
                  >
                    Request Private Tour of Shortlist
                  </button>
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* List Your Property Modal */}
      {listPropertyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => {
              setListPropertyOpen(false);
              setListSubmitted(false);
            }}
            className="fixed inset-0 bg-primary-deep/65"
            aria-hidden="true"
          />
          <div className="relative z-10 bg-surface border border-border-soft rounded-lg max-w-lg w-full p-6 lg:p-8 flex flex-col gap-5 hero-panel-shadow max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-label text-label-sm uppercase text-accent-dark">
                  Private Seller Advisory
                </span>
                <h2 className="font-headline text-headline-md text-primary mt-1">
                  List Your Dubai Property
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => {
                  setListPropertyOpen(false);
                  setListSubmitted(false);
                }}
                className="w-9 h-9 rounded-full border border-border-soft flex items-center justify-center text-primary hover:bg-surface-ivory"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {listSubmitted ? (
              <div className="p-5 rounded-md bg-surface-ivory border border-accent flex flex-col gap-3">
                <div className="flex items-center gap-2 text-primary font-title text-title-md">
                  <CheckCircle2 className="w-5 h-5 text-accent-dark" aria-hidden="true" />
                  <span>Valuation Request Received</span>
                </div>
                <p className="font-body text-body-md text-text-subtle">
                  A senior Aurelia Estates advisor specializing in your community will contact you within 24 hours with a tailored market valuation.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setListPropertyOpen(false);
                    setListSubmitted(false);
                  }}
                  className="self-start px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setListSubmitted(true);
                }}
                className="flex flex-col gap-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Phone / WhatsApp
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="+971 50 000 0000"
                      className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Community
                    </span>
                    <select className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none">
                      {DUBAI_COMMUNITIES.map((community) => (
                        <option key={community} value={community}>
                          {community}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Listing Intent
                    </span>
                    <select className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none">
                      <option value="Sale">For Sale</option>
                      <option value="Rent">For Annual Rent</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-text-subtle">
                    Property Details
                  </span>
                  <textarea
                    rows={3}
                    placeholder="Tower or villa community, bedrooms, approximate sqft, and target price in AED..."
                    className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
                >
                  Request Private Valuation
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Sign In / Client Portal Modal */}
      {signInOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSignInOpen(false)}
            className="fixed inset-0 bg-primary-deep/65"
            aria-hidden="true"
          />
          <div className="relative z-10 bg-surface border border-border-soft rounded-lg max-w-md w-full p-6 lg:p-8 flex flex-col gap-5 hero-panel-shadow">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-label text-label-sm uppercase text-accent-dark">
                  Aurelia Private Client
                </span>
                <h2 className="font-headline text-headline-md text-primary mt-1">
                  {isAuthenticated ? `Welcome, ${user?.name}` : 'Client Sign In'}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close sign in dialog"
                onClick={() => setSignInOpen(false)}
                className="w-9 h-9 rounded-full border border-border-soft flex items-center justify-center text-primary hover:bg-surface-ivory"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {isAuthenticated ? (
              <div className="flex flex-col gap-4">
                <p className="font-body text-body-md text-text-subtle">
                  Your private shortlist ({shortlistedProperties.length} saved residences) is synced on this device.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSignInOpen(false);
                      setShortlistOpen(true);
                    }}
                    className="flex-1 px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover"
                  >
                    View Shortlist
                  </button>
                  <button
                    type="button"
                    onClick={logoutHandler}
                    className="px-4 py-2.5 rounded border border-border-soft text-primary font-label text-label-lg hover:bg-surface-ivory"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <FormProvider {...methods}>
                <form
                  onSubmit={handleSubmit(onSubmit, onInvalid)}
                  className="flex flex-col gap-4"
                >
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Email Address
                    </span>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="client@example.com"
                      className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
                    />
                    <FieldError message={errors.email?.message as string} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Password
                    </span>
                    <input
                      {...register("password")}
                      type="password"
                      placeholder="Password"
                      className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
                    />
                    <FieldError message={errors.password?.message as string} />
                  </label>
                  <button
                    type="submit"
                    className="w-full px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
                  >
                    Continue to Client Portal
                  </button>
                </form>
              </FormProvider>
            )}
          </div>
        </div>
      )}

      {/* Contact Advisory Team Modal */}
      {contactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => {
              setContactOpen(false);
              setContactSubmitted(false);
            }}
            className="fixed inset-0 bg-primary-deep/65"
            aria-hidden="true"
          />
          <div className="relative z-10 bg-surface border border-border-soft rounded-lg max-w-lg w-full p-6 lg:p-8 flex flex-col gap-5 hero-panel-shadow">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-label text-label-sm uppercase text-accent-dark">
                  Private Client Desk
                </span>
                <h2 className="font-headline text-headline-md text-primary mt-1">
                  Speak with Our Dubai Advisory Team
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close contact dialog"
                onClick={() => {
                  setContactOpen(false);
                  setContactSubmitted(false);
                }}
                className="w-9 h-9 rounded-full border border-border-soft flex items-center justify-center text-primary hover:bg-surface-ivory"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {contactSubmitted ? (
              <div className="p-5 rounded-md bg-surface-ivory border border-accent flex flex-col gap-3">
                <div className="flex items-center gap-2 text-primary font-title text-title-md">
                  <CheckCircle2 className="w-5 h-5 text-accent-dark" aria-hidden="true" />
                  <span>Consultation Scheduled</span>
                </div>
                <p className="font-body text-body-md text-text-subtle">
                  Thank you. Our DIFC Private Client Desk will reach out shortly to coordinate your consultation.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContactOpen(false);
                    setContactSubmitted(false);
                  }}
                  className="self-start px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSubmitted(true);
                }}
                className="flex flex-col gap-4"
              >
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-text-subtle">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
                  />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Email
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Phone
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="+971 50 000 0000"
                      className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-text-subtle">
                    Inquiry
                  </span>
                  <textarea
                    rows={3}
                    defaultValue="I would like to discuss private residential opportunities in Dubai."
                    className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
                >
                  Send Private Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
