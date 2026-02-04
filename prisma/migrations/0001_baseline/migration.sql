-- CreateTable
CREATE TABLE "contact_raiqalabs_forms" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "message" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "contact_raiqalabs_forms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contact_raiqalabs_healthcare" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "message" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "contact_raiqalabs_healthcare_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "contact_raiqalabs_forms_email_idx" ON "contact_raiqalabs_forms"("email");

-- CreateIndex
CREATE INDEX "contact_raiqalabs_forms_createdAt_idx" ON "contact_raiqalabs_forms"("createdAt");

-- CreateIndex
CREATE INDEX "contact_raiqalabs_healthcare_email_idx" ON "contact_raiqalabs_healthcare"("email");

-- CreateIndex
CREATE INDEX "contact_raiqalabs_healthcare_createdAt_idx" ON "contact_raiqalabs_healthcare"("createdAt");

