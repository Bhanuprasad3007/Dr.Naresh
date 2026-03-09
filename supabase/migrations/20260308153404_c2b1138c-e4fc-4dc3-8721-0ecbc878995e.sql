
-- Fix: Replace overly-permissive INSERT policies with explicit public access
-- Reviews: allow anyone to insert (patient submissions - intentionally public)
DROP POLICY IF EXISTS "Anyone can submit a review" ON public.reviews;
CREATE POLICY "Anyone can submit a review" ON public.reviews
  FOR INSERT WITH CHECK (
    patient_name IS NOT NULL AND
    rating >= 1 AND rating <= 5 AND
    comment IS NOT NULL
  );

-- Appointments: allow anyone to insert (patient form submissions - intentionally public)
DROP POLICY IF EXISTS "Anyone can submit appointment requests" ON public.appointments;
CREATE POLICY "Anyone can submit appointment requests" ON public.appointments
  FOR INSERT WITH CHECK (
    patient_name IS NOT NULL AND
    phone IS NOT NULL AND
    email IS NOT NULL
  );
