-- Step 1: Add new columns as nullable
ALTER TABLE "contact_raiqalabs_forms" 
ADD COLUMN IF NOT EXISTS "fullName" TEXT,
ADD COLUMN IF NOT EXISTS "mobileNumber" TEXT,
ADD COLUMN IF NOT EXISTS "serviceQuery" TEXT,
ADD COLUMN IF NOT EXISTS "challenge" TEXT,
ADD COLUMN IF NOT EXISTS "helpMessage" TEXT,
ADD COLUMN IF NOT EXISTS "privacyPolicyAgreed" BOOLEAN DEFAULT false;

-- Step 2: Migrate data from old columns to new columns
UPDATE "contact_raiqalabs_forms" 
SET 
  "fullName" = COALESCE("name", ''),
  "mobileNumber" = "phone",
  "helpMessage" = "message",
  "serviceQuery" = COALESCE("serviceQuery", 'Not Sure Yet (I need guidance)'),
  "challenge" = COALESCE("challenge", 'Other (please specify)'),
  "privacyPolicyAgreed" = COALESCE("privacyPolicyAgreed", false)
WHERE "fullName" IS NULL OR "serviceQuery" IS NULL OR "challenge" IS NULL;

-- Step 3: Make new required columns NOT NULL
ALTER TABLE "contact_raiqalabs_forms" 
ALTER COLUMN "fullName" SET NOT NULL,
ALTER COLUMN "serviceQuery" SET NOT NULL,
ALTER COLUMN "challenge" SET NOT NULL,
ALTER COLUMN "privacyPolicyAgreed" SET NOT NULL,
ALTER COLUMN "privacyPolicyAgreed" SET DEFAULT false;

-- Step 4: Drop old columns
ALTER TABLE "contact_raiqalabs_forms" 
DROP COLUMN IF EXISTS "name",
DROP COLUMN IF EXISTS "phone",
DROP COLUMN IF EXISTS "message";

