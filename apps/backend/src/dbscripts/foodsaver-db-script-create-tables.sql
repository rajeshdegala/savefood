--## Create DB Script for FoodSaver

-- Drop and create database
DROP DATABASE IF EXISTS DDMA WITH (FORCE);
CREATE DATABASE DDMA;

\c DDMA

-- ============================================================
-- ENUMS
-- ============================================================

CREATE TYPE "Role" AS ENUM ('USER', 'RESTAURANT', 'ADMIN');
CREATE TYPE "DealStatus" AS ENUM ('ACTIVE', 'EXPIRED', 'PAUSED');
CREATE TYPE "OrderStatus" AS ENUM ('PENDING_PAYMENT', 'CONFIRMED', 'CANCELLED', 'PICKED_UP');
CREATE TYPE "PaymentProvider" AS ENUM ('RAZORPAY');
CREATE TYPE "PaymentStatus" AS ENUM ('CREATED', 'CAPTURED', 'FAILED', 'REFUNDED');


-- ============================================================
-- MODULE: Identity / Auth
-- ============================================================

CREATE TABLE "User" (
    id              TEXT NOT NULL,
    phone           VARCHAR(20) UNIQUE NOT NULL,
    "passwordHash"  TEXT NOT NULL,
    role            "Role" NOT NULL DEFAULT 'USER',
    "createdAt"     TIMESTAMP NOT NULL DEFAULT now(),

    CONSTRAINT user_pk PRIMARY KEY (id)
);

CREATE TABLE "CustomerProfile" (
    id          TEXT NOT NULL,
    "userId"    TEXT UNIQUE NOT NULL,
    name        TEXT NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT now(),

    CONSTRAINT customer_profile_pk      PRIMARY KEY (id),
    CONSTRAINT customer_profile_user_fk FOREIGN KEY ("userId") REFERENCES "User"(id)
);


-- ============================================================
-- MODULE: Marketplace
-- ============================================================

CREATE TABLE "Restaurant" (
    id          TEXT NOT NULL,
    name        TEXT NOT NULL,
    "ownerId"   TEXT UNIQUE NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT now(),

    CONSTRAINT restaurant_pk      PRIMARY KEY (id),
    CONSTRAINT restaurant_user_fk FOREIGN KEY ("ownerId") REFERENCES "User"(id)
);

CREATE TABLE "Deal" (
    id             TEXT NOT NULL,
    title          TEXT NOT NULL,
    quantity       INTEGER NOT NULL DEFAULT 0,
    price          INTEGER NOT NULL,
    "expiresAt"    TIMESTAMP NOT NULL,
    status         "DealStatus" NOT NULL DEFAULT 'ACTIVE',
    "restaurantId" TEXT NOT NULL,
    "createdAt"    TIMESTAMP NOT NULL DEFAULT now(),

    CONSTRAINT deal_pk            PRIMARY KEY (id),
    CONSTRAINT deal_restaurant_fk FOREIGN KEY ("restaurantId") REFERENCES "Restaurant"(id)
);


-- ============================================================
-- MODULE: Orders
-- ============================================================

CREATE TABLE "Order" (
    id           TEXT NOT NULL,
    "userId"     TEXT NOT NULL,
    "dealId"     TEXT NOT NULL,
    quantity     INTEGER NOT NULL,
    amount       INTEGER NOT NULL,
    status       "OrderStatus" NOT NULL DEFAULT 'PENDING_PAYMENT',
    "pickupCode" TEXT UNIQUE,
    "pickupAt"   TIMESTAMP,
    "createdAt"  TIMESTAMP NOT NULL DEFAULT now(),

    CONSTRAINT order_pk      PRIMARY KEY (id),
    CONSTRAINT order_user_fk FOREIGN KEY ("userId") REFERENCES "User"(id),
    CONSTRAINT order_deal_fk FOREIGN KEY ("dealId") REFERENCES "Deal"(id)
);

CREATE TABLE "Payment" (
    id            TEXT NOT NULL,
    "orderId"     TEXT UNIQUE NOT NULL,
    provider      "PaymentProvider" NOT NULL DEFAULT 'RAZORPAY',
    "providerRef" TEXT UNIQUE,
    status        "PaymentStatus" NOT NULL DEFAULT 'CREATED',
    "createdAt"   TIMESTAMP NOT NULL DEFAULT now(),

    CONSTRAINT payment_pk       PRIMARY KEY (id),
    CONSTRAINT payment_order_fk FOREIGN KEY ("orderId") REFERENCES "Order"(id)
);
