export interface AppStoreLookupBody {
  /** at most 500 characters */
  appStoreUrl?: string | null;
  /** at most 500 characters */
  googlePlayUrl?: string | null;
}

export interface AppsInstallBody {
  timeZone?: string | null;
  complianceAccepted?: boolean | null;
}

export type AutomationCreateBody = Record<string, unknown>;

export type AutomationEnrollBody = Record<string, unknown>;

export type AutomationUpdateBody = Record<string, unknown>;

export interface BlogBulkBody {
  /** each item: at most 64 characters; at most 200 items; at least 1 item */
  ids: string[];
  op: "publish" | "unpublish" | "delete" | "author" | "feature" | "unfeature";
  /** at most 64 characters */
  authorId?: string | null;
}

export interface BlogCreateBody {
  /** at least 1 character */
  title: string;
  /** matches /^[A-Za-z0-9][A-Za-z0-9/-]*$/; at least 1 character */
  slug: string;
  excerpt?: string | null;
  /** at most 1000000 characters */
  body: string;
  status?: "draft" | "scheduled" | "published" | null;
  publishAt?: string | null;
  tags?: string[] | null;
  categories?: string[] | null;
  featuredImageUrl?: string | null;
  authorId?: string | null;
  coAuthorIds?: string[] | null;
  emailOnPublish?: boolean | null;
  sectionId?: string | null;
  commentsDisabled?: boolean | null;
  shareOnPublish?: boolean | null;
  tableOfContents?: boolean | null;
  featured?: boolean | null;
  seo?: {
    /** at most 300 characters */
    title?: string | null;
    /** at most 1000 characters */
    description?: string | null;
    /** at most 2048 characters */
    ogImage?: string | null;
    noIndex?: boolean | null;
  } | null;
  /** at most 2000 characters */
  shareText?: string | null;
  access?: {
    mode: "public" | "password" | "members";
    /** at most 128 characters */
    password?: string | null;
    requiredTierIds?: string[] | null;
    /** at most 40 characters */
    earlyAccessUntil?: string | null;
    unlockPriceCents?: number | null;
  } | null;
}

export type BlogCreateAuthorBody = Record<string, unknown>;

export interface BlogCreatePollBody {
  /** at most 280 characters; at least 1 character */
  question: string;
  options: unknown[];
  status?: "open" | "closed" | null;
  /** at most 40 characters */
  closesAt?: string | null;
  resultsVisibility?: "always" | "after_vote" | "after_close" | null;
  requiredTierIds?: string[] | null;
}

export interface BlogCreateSectionBody {
  /** at most 160 characters; at least 1 character */
  title: string;
  /** matches /^[A-Za-z0-9][A-Za-z0-9/-]*$/; at least 1 character */
  slug: string;
  /** at most 2000 characters */
  description?: string | null;
  subscriberListId?: string | null;
}

export interface BlogModerateCommentBody {
  status: "visible" | "removed";
}

export interface BlogSetPostAccessBody {
  mode: "public" | "password" | "members";
  /** at most 128 characters */
  password?: string | null;
  requiredTierIds?: string[] | null;
  /** at most 40 characters */
  earlyAccessUntil?: string | null;
  unlockPriceCents?: number | null;
}

export interface BlogUpdateBody {
  /** at least 1 character */
  title: string;
  /** matches /^[A-Za-z0-9][A-Za-z0-9/-]*$/; at least 1 character */
  slug: string;
  excerpt?: string | null;
  /** at most 1000000 characters */
  body: string;
  status?: "draft" | "scheduled" | "published" | null;
  publishAt?: string | null;
  tags?: string[] | null;
  categories?: string[] | null;
  featuredImageUrl?: string | null;
  authorId?: string | null;
  coAuthorIds?: string[] | null;
  emailOnPublish?: boolean | null;
  sectionId?: string | null;
  commentsDisabled?: boolean | null;
  shareOnPublish?: boolean | null;
  tableOfContents?: boolean | null;
  featured?: boolean | null;
  seo?: {
    /** at most 300 characters */
    title?: string | null;
    /** at most 1000 characters */
    description?: string | null;
    /** at most 2048 characters */
    ogImage?: string | null;
    noIndex?: boolean | null;
  } | null;
  /** at most 2000 characters */
  shareText?: string | null;
  access?: {
    mode: "public" | "password" | "members";
    /** at most 128 characters */
    password?: string | null;
    requiredTierIds?: string[] | null;
    /** at most 40 characters */
    earlyAccessUntil?: string | null;
    unlockPriceCents?: number | null;
  } | null;
}

export type BlogUpdateAuthorBody = Record<string, unknown>;

export interface BlogUpdatePollBody {
  /** at most 280 characters; at least 1 character */
  question: string;
  options: unknown[];
  status?: "open" | "closed" | null;
  /** at most 40 characters */
  closesAt?: string | null;
  resultsVisibility?: "always" | "after_vote" | "after_close" | null;
  requiredTierIds?: string[] | null;
}

export interface BlogUpdateSectionBody {
  /** at most 160 characters; at least 1 character */
  title: string;
  /** matches /^[A-Za-z0-9][A-Za-z0-9/-]*$/; at least 1 character */
  slug: string;
  /** at most 2000 characters */
  description?: string | null;
  subscriberListId?: string | null;
}

export interface BookingsCreateServiceBody {
  name?: string | null;
  description?: string | null;
  durationMinutes?: number | null;
  bufferBeforeMinutes?: number | null;
  bufferAfterMinutes?: number | null;
  location?: string | null;
  priceCents?: number | null;
  currency?: string | null;
  paymentMode?: string | null;
  depositType?: string | null;
  depositValue?: number | null;
  capacity?: number | null;
  waitlistEnabled?: boolean | null;
  staffIds?: string[] | null;
  active?: boolean | null;
  sortOrder?: number | null;
}

export interface BookingsCreateStaffBody {
  name?: string | null;
  email?: string | null;
  bio?: string | null;
  photoUrl?: string | null;
  weeklyHours?: object | null;
  active?: boolean | null;
  sortOrder?: number | null;
}

export interface BookingsCreateTimeOffBody {
  date: string;
  intervals?: unknown[] | null;
  note?: string | null;
}

export interface BookingsSetAttendanceBody {
  status: "confirmed" | "completed" | "no_show";
}

export interface BookingsUpdateServiceBody {
  name?: string | null;
  description?: string | null;
  durationMinutes?: number | null;
  bufferBeforeMinutes?: number | null;
  bufferAfterMinutes?: number | null;
  location?: string | null;
  priceCents?: number | null;
  currency?: string | null;
  paymentMode?: string | null;
  depositType?: string | null;
  depositValue?: number | null;
  capacity?: number | null;
  waitlistEnabled?: boolean | null;
  staffIds?: string[] | null;
  active?: boolean | null;
  sortOrder?: number | null;
}

export interface BookingsUpdateSettingsBody {
  timeZone?: string | null;
  slotIntervalMinutes?: number | null;
  minNoticeMinutes?: number | null;
  maxAdvanceDays?: number | null;
  cancelWindowHours?: number | null;
  reminderHours?: number | null;
  notifyEmail?: string | null;
  feedIncludesContact?: boolean | null;
}

export interface BookingsUpdateStaffBody {
  name?: string | null;
  email?: string | null;
  bio?: string | null;
  photoUrl?: string | null;
  weeklyHours?: object | null;
  active?: boolean | null;
  sortOrder?: number | null;
}

export interface CmsCreateCollectionBody {
  name: string;
  slug?: string | null;
  description?: string | null;
  fields: unknown[];
  titleField: string;
}

export interface CmsCreateItemBody {
  slug?: string | null;
  status?: "draft" | "published" | null;
  values: object;
  seoTitle?: string | null;
  seoDescription?: string | null;
  coverImageUrl?: string | null;
  sortOrder?: number | null;
}

export interface CmsUpdateCollectionBody {
  name: string;
  slug?: string | null;
  description?: string | null;
  fields: unknown[];
  titleField: string;
}

export interface CmsUpdateItemBody {
  slug?: string | null;
  status?: "draft" | "published" | null;
  values: object;
  seoTitle?: string | null;
  seoDescription?: string | null;
  coverImageUrl?: string | null;
  sortOrder?: number | null;
}

export interface CommerceAddOrderNoteBody {
  /** at most 2000 characters; at least 1 character */
  body: string;
}

export interface CommerceCreateCollectionBody {
  /** at most 200 characters; at least 1 character */
  title: string;
  /** matches /^[a-z0-9]+(?:-[a-z0-9]+)*$/; at most 190 characters */
  slug: string;
  /** at most 20000 characters */
  description?: string | null;
  /** maximum 100000000; minimum 0 */
  priceCents: number;
  /** at most 2000 characters */
  imageUrl?: string | null;
  status: "draft" | "active";
  /** each item: at most 64 characters; at most 500 items */
  postIds: string[];
}

export interface CommerceCreateCouponBody {
  /** matches /^[A-Za-z0-9][A-Za-z0-9-]{0,63}$/; at most 64 characters; at least 1 character */
  code: string;
  type?: "percent" | "fixed" | null;
  /** maximum 100000000; minimum 1 */
  value?: number | null;
  trigger?: "code" | "automatic" | null;
  effect?: {
    kind: "percent" | "fixed" | "bogo" | "tiered";
    bogo?: {
      /** maximum 99; minimum 1 */
      buyQty: number;
      /** maximum 99; minimum 1 */
      getQty: number;
      /** maximum 100; minimum 1 */
      getDiscountPercent: number;
    } | null;
    tiered?: {
      /** at most 10 items */
      tiers: Array<{
        /** maximum 100000000; minimum 0 */
        minSubtotalCents: number;
        /** maximum 100; minimum 1 */
        percentOff: number;
      }>;
    } | null;
  } | null;
  appliesTo: "all" | "products" | "memberships";
  duration?: "once" | "repeating" | "forever" | null;
  /** maximum 36; minimum 1 */
  durationMonths?: number | null;
  /** at most 500 items */
  productIds?: string[] | null;
  /** maximum 100000000; minimum 0 */
  minSubtotalCents?: number | null;
  /** maximum 1000000; minimum 1 */
  maxRedemptions?: number | null;
  firstOrderOnly?: boolean | null;
  /** maximum 1000; minimum 1 */
  maxPerCustomer?: number | null;
  /** at most 40 characters */
  startsAt?: string | null;
  /** at most 40 characters */
  expiresAt?: string | null;
  active: boolean;
}

export interface CommerceCreatePriceTierBody {
  /** at most 120 characters; at least 1 character */
  name: string;
  /** maximum 100; minimum 1 */
  discountPercent: number;
}

export interface CommerceCreateProductBody {
  /** at most 200 characters; at least 1 character */
  title: string;
  /** matches /^[a-z0-9]+(?:-[a-z0-9]+)*$/; at most 190 characters */
  slug: string;
  /** at most 20000 characters */
  description?: string | null;
  /** maximum 100000000; minimum 0 */
  priceCents: number;
  /** maximum 100000000; minimum 0 */
  compareAtCents?: number | null;
  /** each item: at most 64 characters; at most 12 items */
  crossSellProductIds?: string[] | null;
  /** at most 4 items */
  quantityBreaks?: Array<{
    /** maximum 999; minimum 2 */
    minQty: number;
    /** maximum 90; minimum 1 */
    percentOff: number;
  }> | null;
  /** at most 5 items */
  personalisation?: Array<{
    /** at most 16 characters */
    key?: string | null;
    type: "text" | "choice" | "checkbox";
    /** at most 200 characters */
    label: string;
    required?: boolean | null;
    /** maximum 200; minimum 1 */
    maxLength?: number | null;
    /** at most 20 items */
    choices?: Array<{
      /** at most 200 characters */
      label: string;
      /** maximum 100000000; minimum 0 */
      surchargeCents?: number | null;
    }> | null;
    /** maximum 100000000; minimum 0 */
    surchargeCents?: number | null;
  }> | null;
  returnableWhenPersonalised?: boolean | null;
  /** at most 4 items */
  infoSections?: Array<{
    /** at most 60 characters */
    title: string;
    /** at most 10000 characters */
    body: string;
  }> | null;
  seo?: {
    /** at most 300 characters */
    title?: string | null;
    /** at most 1000 characters */
    description?: string | null;
    /** at most 2048 characters */
    ogImage?: string | null;
    noIndex?: boolean | null;
  } | null;
  /** at most 2000 characters */
  imageUrl?: string | null;
  productType: "physical" | "digital";
  status: "draft" | "active";
  /** at most 128 characters */
  category?: string | null;
  /** maximum 1000000; minimum 0 */
  stock?: number | null;
  /** each item: at most 2000 characters; at most 12 items */
  images?: string[] | null;
  /** at most 3 items */
  optionAxes?: Array<{
    /** at most 64 characters; at least 1 character */
    name: string;
    /** each item: at most 64 characters; at most 24 items; at least 1 item */
    values: string[];
  }> | null;
  /** at most 100 items */
  variants?: Array<{
    /** at most 64 characters */
    id?: string | null;
    options: object;
    /** maximum 100000000; minimum 0 */
    priceCents?: number | null;
    /** maximum 100000000; minimum 0 */
    compareAtCents?: number | null;
    /** maximum 1000000; minimum 0 */
    stock?: number | null;
    /** at most 64 characters */
    sku?: string | null;
    /** at most 2000 characters */
    imageUrl?: string | null;
    /** at most 190 characters */
    barcode?: string | null;
    /** maximum 10000000; minimum 0 */
    weightGrams?: number | null;
    dimsMm?: object | null;
  }> | null;
  /** at most 190 characters */
  sku?: string | null;
  /** at most 190 characters */
  barcode?: string | null;
  /** at most 70 characters */
  brand?: string | null;
  /** maximum 10000000; minimum 0 */
  weightGrams?: number | null;
  dimsMm?: object | null;
  isBookingPackage?: boolean | null;
  packageSessions?: number | null;
  /** each item: at most 64 characters; at most 200 items */
  packageServiceIds?: string[] | null;
  packageExpiresMonths?: number | null;
  isGiftCard?: boolean | null;
  isSubscription?: boolean | null;
  /** at most 190 characters */
  subscriptionPriceId?: string | null;
  /** maximum 365; minimum 0 */
  subscriptionTrialDays?: number | null;
  /** maximum 24; minimum 0 */
  giftDurationMonths?: number | null;
  featured?: boolean | null;
  subscriptionInterval?: "day" | "week" | "month" | "year" | null;
  subscriptionAltPrice?: {
    /** at most 190 characters; at least 1 character */
    priceId: string;
    /** maximum 100000000; minimum 0 */
    priceCents: number;
    interval: "day" | "week" | "month" | "year";
  } | null;
  /** each item: at most 64 characters; at most 24 items */
  relatedProductIds?: string[] | null;
  /** maximum 1000000; minimum 0 */
  featuredRank?: number | null;
  /** maximum 1000000; minimum 0 */
  lowStockThreshold?: number | null;
  backorderPolicy?: "deny" | "allow" | "preorder" | null;
  /** at most 10 characters */
  availableOn?: string | null;
  /** at most 140 characters */
  preorderMessage?: string | null;
  ageRestriction?: object | null;
}

export interface CommerceCreateProductWithDownloadBody {
  file: Blob;
}

export interface CommerceCreateShipmentBody {
  /** at most 120 characters */
  carrier?: string | null;
  /** at most 190 characters */
  trackingNumber?: string | null;
  /** at most 200 items; at least 1 item */
  items: Array<{
    /** at most 64 characters; at least 1 character */
    productId: string;
    /** at most 64 characters */
    variantId?: string | null;
    /** minimum 1 */
    qty: number;
  }>;
}

export type CommerceDecideReturnBody = Record<string, unknown>;

export interface CommerceImportExternalCatalogBody {
  source: "shopify" | "squarespace" | "opencart" | "woocommerce" | "wix";
  /** at most 20000000 characters; at least 1 character */
  csv: string;
  rehostImages?: boolean | null;
  dryRun?: boolean | null;
}

export interface CommerceImportProductsBody {
  /** at most 2000000 characters; at least 1 character */
  csv: string;
}

export interface CommerceModerateReviewBody {
  status: "approved" | "removed";
  /** each item: at most 64 characters; at most 12 items */
  photoIds?: string[] | null;
}

export type CommerceReceiveReturnBody = Record<string, unknown>;

export interface CommerceSetFulfillmentBody {
  status: "unfulfilled" | "fulfilled";
  /** at most 190 characters */
  trackingNumber?: string | null;
}

export interface CommerceSetGiftMessageBody {
  /** at most 500 characters */
  message?: string | null;
}

export interface CommerceSetOrderStatusBody {
  status: "pending" | "paid" | "canceled" | "refunded";
}

export interface CommerceUpdateCollectionBody {
  /** at most 200 characters; at least 1 character */
  title: string;
  /** matches /^[a-z0-9]+(?:-[a-z0-9]+)*$/; at most 190 characters */
  slug: string;
  /** at most 20000 characters */
  description?: string | null;
  /** maximum 100000000; minimum 0 */
  priceCents: number;
  /** at most 2000 characters */
  imageUrl?: string | null;
  status: "draft" | "active";
  /** each item: at most 64 characters; at most 500 items */
  postIds: string[];
}

export interface CommerceUpdateCouponBody {
  /** matches /^[A-Za-z0-9][A-Za-z0-9-]{0,63}$/; at most 64 characters; at least 1 character */
  code: string;
  type?: "percent" | "fixed" | null;
  /** maximum 100000000; minimum 1 */
  value?: number | null;
  trigger?: "code" | "automatic" | null;
  effect?: {
    kind: "percent" | "fixed" | "bogo" | "tiered";
    bogo?: {
      /** maximum 99; minimum 1 */
      buyQty: number;
      /** maximum 99; minimum 1 */
      getQty: number;
      /** maximum 100; minimum 1 */
      getDiscountPercent: number;
    } | null;
    tiered?: {
      /** at most 10 items */
      tiers: Array<{
        /** maximum 100000000; minimum 0 */
        minSubtotalCents: number;
        /** maximum 100; minimum 1 */
        percentOff: number;
      }>;
    } | null;
  } | null;
  appliesTo: "all" | "products" | "memberships";
  duration?: "once" | "repeating" | "forever" | null;
  /** maximum 36; minimum 1 */
  durationMonths?: number | null;
  /** at most 500 items */
  productIds?: string[] | null;
  /** maximum 100000000; minimum 0 */
  minSubtotalCents?: number | null;
  /** maximum 1000000; minimum 1 */
  maxRedemptions?: number | null;
  firstOrderOnly?: boolean | null;
  /** maximum 1000; minimum 1 */
  maxPerCustomer?: number | null;
  /** at most 40 characters */
  startsAt?: string | null;
  /** at most 40 characters */
  expiresAt?: string | null;
  active: boolean;
}

export interface CommerceUpdateCustomerBody {
  taxExempt?: boolean | null;
  /** at most 64 characters */
  priceTier?: string | null;
  /** each item: at most 48 characters; at most 32 items */
  tags?: string[] | null;
}

export interface CommerceUpdateProductBody {
  /** at most 200 characters; at least 1 character */
  title: string;
  /** matches /^[a-z0-9]+(?:-[a-z0-9]+)*$/; at most 190 characters */
  slug: string;
  /** at most 20000 characters */
  description?: string | null;
  /** maximum 100000000; minimum 0 */
  priceCents: number;
  /** maximum 100000000; minimum 0 */
  compareAtCents?: number | null;
  /** each item: at most 64 characters; at most 12 items */
  crossSellProductIds?: string[] | null;
  /** at most 4 items */
  quantityBreaks?: Array<{
    /** maximum 999; minimum 2 */
    minQty: number;
    /** maximum 90; minimum 1 */
    percentOff: number;
  }> | null;
  /** at most 5 items */
  personalisation?: Array<{
    /** at most 16 characters */
    key?: string | null;
    type: "text" | "choice" | "checkbox";
    /** at most 200 characters */
    label: string;
    required?: boolean | null;
    /** maximum 200; minimum 1 */
    maxLength?: number | null;
    /** at most 20 items */
    choices?: Array<{
      /** at most 200 characters */
      label: string;
      /** maximum 100000000; minimum 0 */
      surchargeCents?: number | null;
    }> | null;
    /** maximum 100000000; minimum 0 */
    surchargeCents?: number | null;
  }> | null;
  returnableWhenPersonalised?: boolean | null;
  /** at most 4 items */
  infoSections?: Array<{
    /** at most 60 characters */
    title: string;
    /** at most 10000 characters */
    body: string;
  }> | null;
  seo?: {
    /** at most 300 characters */
    title?: string | null;
    /** at most 1000 characters */
    description?: string | null;
    /** at most 2048 characters */
    ogImage?: string | null;
    noIndex?: boolean | null;
  } | null;
  /** at most 2000 characters */
  imageUrl?: string | null;
  productType: "physical" | "digital";
  status: "draft" | "active";
  /** at most 128 characters */
  category?: string | null;
  /** maximum 1000000; minimum 0 */
  stock?: number | null;
  /** each item: at most 2000 characters; at most 12 items */
  images?: string[] | null;
  /** at most 3 items */
  optionAxes?: Array<{
    /** at most 64 characters; at least 1 character */
    name: string;
    /** each item: at most 64 characters; at most 24 items; at least 1 item */
    values: string[];
  }> | null;
  /** at most 100 items */
  variants?: Array<{
    /** at most 64 characters */
    id?: string | null;
    options: object;
    /** maximum 100000000; minimum 0 */
    priceCents?: number | null;
    /** maximum 100000000; minimum 0 */
    compareAtCents?: number | null;
    /** maximum 1000000; minimum 0 */
    stock?: number | null;
    /** at most 64 characters */
    sku?: string | null;
    /** at most 2000 characters */
    imageUrl?: string | null;
    /** at most 190 characters */
    barcode?: string | null;
    /** maximum 10000000; minimum 0 */
    weightGrams?: number | null;
    dimsMm?: object | null;
  }> | null;
  /** at most 190 characters */
  sku?: string | null;
  /** at most 190 characters */
  barcode?: string | null;
  /** at most 70 characters */
  brand?: string | null;
  /** maximum 10000000; minimum 0 */
  weightGrams?: number | null;
  dimsMm?: object | null;
  isBookingPackage?: boolean | null;
  packageSessions?: number | null;
  /** each item: at most 64 characters; at most 200 items */
  packageServiceIds?: string[] | null;
  packageExpiresMonths?: number | null;
  isGiftCard?: boolean | null;
  isSubscription?: boolean | null;
  /** at most 190 characters */
  subscriptionPriceId?: string | null;
  /** maximum 365; minimum 0 */
  subscriptionTrialDays?: number | null;
  /** maximum 24; minimum 0 */
  giftDurationMonths?: number | null;
  featured?: boolean | null;
  subscriptionInterval?: "day" | "week" | "month" | "year" | null;
  subscriptionAltPrice?: {
    /** at most 190 characters; at least 1 character */
    priceId: string;
    /** maximum 100000000; minimum 0 */
    priceCents: number;
    interval: "day" | "week" | "month" | "year";
  } | null;
  /** each item: at most 64 characters; at most 24 items */
  relatedProductIds?: string[] | null;
  /** maximum 1000000; minimum 0 */
  featuredRank?: number | null;
  /** maximum 1000000; minimum 0 */
  lowStockThreshold?: number | null;
  backorderPolicy?: "deny" | "allow" | "preorder" | null;
  /** at most 10 characters */
  availableOn?: string | null;
  /** at most 140 characters */
  preorderMessage?: string | null;
  ageRestriction?: object | null;
}

export interface CommerceUpdateProductWithDownloadBody {
  file: Blob;
}

export interface CommerceUploadProductDownloadBody {
  file: Blob;
}

export interface CommerceBulkEditBody {
  /** each item: at most 64 characters; at most 1000 items */
  ids?: string[] | null;
  filter?: {
    status?: "active" | "draft" | null;
    /** at most 128 characters */
    category?: string | null;
    /** at most 200 characters */
    query?: string | null;
  } | null;
  op: "setStatus" | "setCategory" | "adjustPrice" | "setCompareAt" | "adjustStock" | "setStock" | "delete";
  status?: "active" | "draft" | null;
  /** at most 200 characters */
  category?: string | null;
  priceMode?: "percent" | "fixed" | null;
  percent?: number | null;
  amountCents?: number | null;
  round?: "none" | "99" | "00" | null;
  compareAtCents?: number | null;
  delta?: number | null;
  stock?: number | null;
  dryRun?: boolean | null;
}

export interface CommerceCreateBody {
  /** each item: at most 64 characters; at most 50 items */
  tierIds?: string[] | null;
  /** maximum 90; minimum 1 */
  percentOff: number;
  /** maximum 24; minimum 1 */
  durationMonths?: number | null;
  /** at most 120 characters */
  headline?: string | null;
  /** at most 600 characters */
  body?: string | null;
  active?: boolean | null;
  /** maximum 3650; minimum 1 */
  cooldownDays?: number | null;
}

export interface CommerceUpdateBody {
  /** each item: at most 64 characters; at most 50 items */
  tierIds?: string[] | null;
  /** maximum 90; minimum 1 */
  percentOff: number;
  /** maximum 24; minimum 1 */
  durationMonths?: number | null;
  /** at most 120 characters */
  headline?: string | null;
  /** at most 600 characters */
  body?: string | null;
  active?: boolean | null;
  /** maximum 3650; minimum 1 */
  cooldownDays?: number | null;
}

export interface ContactsAddNoteBody {
  /** at most 5000 characters */
  body: string;
}

export interface ContactsUpdateNoteBody {
  /** at most 5000 characters */
  body: string;
}

export interface CoursesAddLessonBody {
  /** at most 64 characters */
  moduleId: string;
  /** at most 64 characters */
  pageId: string;
  preview?: boolean | null;
  required?: boolean | null;
}

export interface CoursesAddModuleBody {
  /** at most 160 characters */
  title?: string | null;
  dripDays?: number | null;
}

export interface CoursesCreateBody {
  /** at most 160 characters */
  title?: string | null;
  /** at most 80 characters */
  slug?: string | null;
  /** at most 2000 characters */
  description?: string | null;
  /** at most 2048 characters */
  imageUrl?: string | null;
  status?: "draft" | "published" | "archived" | null;
  access?: "free" | "tiers" | "purchase" | "tiers_or_purchase" | null;
  /** each item: at most 64 characters; at most 20 items */
  requiredTierIds?: string[] | null;
  priceCents?: number | null;
  /** at most 64 characters */
  landingPageId?: string | null;
}

export interface CoursesGrantBody {
  /** at most 254 characters */
  email: string;
}

export interface CoursesReorderBody {
  /** at most 50 items */
  modules: Array<{
    /** at most 64 characters */
    id: string;
    /** each item: at most 64 characters; at most 100 items */
    lessonIds: string[];
  }>;
}

export interface CoursesUpdateBody {
  /** at most 160 characters */
  title?: string | null;
  /** at most 80 characters */
  slug?: string | null;
  /** at most 2000 characters */
  description?: string | null;
  /** at most 2048 characters */
  imageUrl?: string | null;
  status?: "draft" | "published" | "archived" | null;
  access?: "free" | "tiers" | "purchase" | "tiers_or_purchase" | null;
  /** each item: at most 64 characters; at most 20 items */
  requiredTierIds?: string[] | null;
  priceCents?: number | null;
  /** at most 64 characters */
  landingPageId?: string | null;
}

export interface CoursesUpdateLessonBody {
  /** at most 64 characters */
  moduleId?: string | null;
  preview?: boolean | null;
  required?: boolean | null;
}

export interface CoursesUpdateModuleBody {
  /** at most 160 characters */
  title?: string | null;
  dripDays?: number | null;
}

export interface CoursesUpdateSettingsBody {
  /** at most 64 characters */
  timeZone?: string | null;
  /** at most 254 characters */
  notifyEmail?: string | null;
  unlockEmails?: boolean | null;
}

export interface DomainsAddBody {
  domain: string;
}

export interface DomainsAddRecordBody {
  type: "A" | "AAAA" | "CNAME" | "MX" | "TXT" | "SRV" | "CAA";
  /** at most 255 characters */
  name: string;
  /** at most 1024 characters */
  content: string;
  ttl?: number | null;
  priority?: number | null;
  password?: string | null;
  totpCode?: string | null;
  federated?: object | null;
}

export interface DomainsRemoveRecordBody {
  password?: string | null;
  totpCode?: string | null;
  federated?: object | null;
}

export interface DomainsUpdateRecordBody {
  type?: "A" | "AAAA" | "CNAME" | "MX" | "TXT" | "SRV" | "CAA" | null;
  /** at most 255 characters */
  name?: string | null;
  /** at most 1024 characters */
  content?: string | null;
  ttl?: number | null;
  priority?: number | null;
  password?: string | null;
  totpCode?: string | null;
  federated?: object | null;
}

export interface DonationsCreateCampaignBody {
  /** at most 120 characters */
  title?: string | null;
  /** at most 2000 characters */
  description?: string | null;
  goalCents?: number | null;
  /** at most 6 items */
  presetAmounts?: number[] | null;
  minCents?: number | null;
  allowRecurring?: boolean | null;
  defaultFrequency?: "once" | "month" | "year" | null;
  /** at most 40 characters */
  startsAt?: string | null;
  /** at most 40 characters */
  endsAt?: string | null;
  showGoal?: boolean | null;
  showDonorCount?: boolean | null;
  active?: boolean | null;
  sortOrder?: number | null;
}

export interface DonationsUpdateCampaignBody {
  /** at most 120 characters */
  title?: string | null;
  /** at most 2000 characters */
  description?: string | null;
  goalCents?: number | null;
  /** at most 6 items */
  presetAmounts?: number[] | null;
  minCents?: number | null;
  allowRecurring?: boolean | null;
  defaultFrequency?: "once" | "month" | "year" | null;
  /** at most 40 characters */
  startsAt?: string | null;
  /** at most 40 characters */
  endsAt?: string | null;
  showGoal?: boolean | null;
  showDonorCount?: boolean | null;
  active?: boolean | null;
  sortOrder?: number | null;
}

export interface DonationsUpdateSettingsBody {
  /** at most 120 characters */
  orgName?: string | null;
  /** at most 254 characters */
  notifyEmail?: string | null;
  feeCoverEnabled?: boolean | null;
  feeCoverPercentBps?: number | null;
  feeCoverFixedCents?: number | null;
  /** each item: one of: month, year; at most 2 items */
  recurringIntervals?: unknown[] | null;
  maxGiftCents?: number | null;
  charityMode?: "none" | "registered" | null;
  /** at most 200 characters */
  charityLegalName?: string | null;
  /** at most 60 characters */
  charityCountry?: string | null;
  /** at most 60 characters */
  charityRegistration?: string | null;
  /** at most 600 characters */
  receiptStatement?: string | null;
  charityConfirmed?: boolean | null;
}

export interface EventsCheckInBody {
  /** at most 40 characters */
  code?: string | null;
  /** at most 64 characters */
  ticketId?: string | null;
}

export interface EventsCreateBody {
  /** at most 160 characters */
  title?: string | null;
  /** at most 80 characters */
  slug?: string | null;
  /** at most 300 characters */
  summary?: string | null;
  /** at most 50000 characters */
  description?: string | null;
  /** at most 1024 characters */
  imageUrl?: string | null;
  start?: {
    /** matches /^\d{4}-\d{2}-\d{2}$/ */
    date: string;
    /** matches /^\d{2}:\d{2}$/ */
    time: string;
  } | null;
  end?: {
    /** matches /^\d{4}-\d{2}-\d{2}$/ */
    date: string;
    /** matches /^\d{2}:\d{2}$/ */
    time: string;
  } | null;
  /** at most 64 characters */
  timeZone?: string | null;
  /** at most 160 characters */
  venueName?: string | null;
  /** at most 500 characters */
  address?: string | null;
  attendance?: "in_person" | "online" | "mixed" | null;
  /** at most 2048 characters */
  onlineUrl?: string | null;
  capacity?: number | null;
  salesEnd?: {
    /** matches /^\d{4}-\d{2}-\d{2}$/ */
    date: string;
    /** matches /^\d{2}:\d{2}$/ */
    time: string;
  } | null;
}

export interface EventsCreateTypeBody {
  /** at most 120 characters */
  name?: string | null;
  /** at most 500 characters */
  description?: string | null;
  priceCents?: number | null;
  /** at most 3 characters */
  currency?: string | null;
  capacity?: number | null;
  salesStart?: {
    /** matches /^\d{4}-\d{2}-\d{2}$/ */
    date: string;
    /** matches /^\d{2}:\d{2}$/ */
    time: string;
  } | null;
  salesEnd?: {
    /** matches /^\d{4}-\d{2}-\d{2}$/ */
    date: string;
    /** matches /^\d{2}:\d{2}$/ */
    time: string;
  } | null;
  maxPerOrder?: number | null;
  active?: boolean | null;
  sortOrder?: number | null;
}

export interface EventsRenameTicketBody {
  /** at most 120 characters */
  attendeeName: string;
}

export interface EventsUpdateBody {
  /** at most 160 characters */
  title?: string | null;
  /** at most 80 characters */
  slug?: string | null;
  /** at most 300 characters */
  summary?: string | null;
  /** at most 50000 characters */
  description?: string | null;
  /** at most 1024 characters */
  imageUrl?: string | null;
  start?: {
    /** matches /^\d{4}-\d{2}-\d{2}$/ */
    date: string;
    /** matches /^\d{2}:\d{2}$/ */
    time: string;
  } | null;
  end?: {
    /** matches /^\d{4}-\d{2}-\d{2}$/ */
    date: string;
    /** matches /^\d{2}:\d{2}$/ */
    time: string;
  } | null;
  /** at most 64 characters */
  timeZone?: string | null;
  /** at most 160 characters */
  venueName?: string | null;
  /** at most 500 characters */
  address?: string | null;
  attendance?: "in_person" | "online" | "mixed" | null;
  /** at most 2048 characters */
  onlineUrl?: string | null;
  capacity?: number | null;
  salesEnd?: {
    /** matches /^\d{4}-\d{2}-\d{2}$/ */
    date: string;
    /** matches /^\d{2}:\d{2}$/ */
    time: string;
  } | null;
}

export interface EventsUpdateSettingsBody {
  /** at most 64 characters */
  timeZone?: string | null;
  /** at most 254 characters */
  notifyEmail?: string | null;
  reminderHours?: number | null;
  paidCancelWindowHours?: number | null;
  askAttendeeNames?: boolean | null;
  askPhone?: boolean | null;
  maxTicketsPerOrder?: number | null;
}

export interface EventsUpdateTypeBody {
  /** at most 120 characters */
  name?: string | null;
  /** at most 500 characters */
  description?: string | null;
  priceCents?: number | null;
  /** at most 3 characters */
  currency?: string | null;
  capacity?: number | null;
  salesStart?: {
    /** matches /^\d{4}-\d{2}-\d{2}$/ */
    date: string;
    /** matches /^\d{2}:\d{2}$/ */
    time: string;
  } | null;
  salesEnd?: {
    /** matches /^\d{4}-\d{2}-\d{2}$/ */
    date: string;
    /** matches /^\d{2}:\d{2}$/ */
    time: string;
  } | null;
  maxPerOrder?: number | null;
  active?: boolean | null;
  sortOrder?: number | null;
}

export type GlobalBlocksCreateBody = Record<string, unknown>;

export type GlobalBlocksUpdateBody = Record<string, unknown>;

export interface InvoicingCreateInvoiceBody {
  /** at most 10 characters */
  issueDate?: string | null;
  /** at most 10 characters */
  supplyDate?: string | null;
  /** at most 10 characters */
  dueDate?: string | null;
  termsDays?: number | null;
  /** at most 60 characters */
  title?: string | null;
  /** at most 64 characters */
  customerId?: string | null;
  /** at most 160 characters */
  name?: string | null;
  /** at most 254 characters */
  email?: string | null;
  /** at most 160 characters */
  company?: string | null;
  address?: {
    /** at most 200 characters */
    line1?: string | null;
    /** at most 200 characters */
    line2?: string | null;
    /** at most 120 characters */
    city?: string | null;
    /** at most 120 characters */
    region?: string | null;
    /** at most 32 characters */
    postalCode?: string | null;
    /** at most 80 characters */
    country?: string | null;
  } | null;
  /** at most 60 characters */
  taxId?: string | null;
  /** at most 100 items */
  lines?: Array<{
    /** at most 500 characters */
    description: string;
    qtyMilli: number;
    unitCents: number;
    /** at most 40 characters */
    taxRateId?: string | null;
  }> | null;
  pricesIncludeTax?: boolean | null;
  /** at most 2000 characters */
  notes?: string | null;
  /** at most 1000 characters */
  footer?: string | null;
}

export interface InvoicingCreatePayLinkBody {
  /** at most 64 characters */
  slug?: string | null;
  /** at most 120 characters */
  title?: string | null;
  /** at most 2000 characters */
  description?: string | null;
  /** at most 1024 characters */
  imageUrl?: string | null;
  amountMode?: "fixed" | "custom" | null;
  amountCents?: number | null;
  minCents?: number | null;
  suggestedCents?: number | null;
  allowQuantity?: boolean | null;
  maxQuantity?: number | null;
  collectPhone?: boolean | null;
  /** at most 120 characters */
  noteLabel?: string | null;
  /** at most 1000 characters */
  thankYouMessage?: string | null;
  maxPayments?: number | null;
  /** at most 40 characters */
  expiresAt?: string | null;
  active?: boolean | null;
}

export interface InvoicingCreateQuoteBody {
  /** at most 10 characters */
  issueDate?: string | null;
  /** at most 10 characters */
  validUntil?: string | null;
  /** at most 60 characters */
  title?: string | null;
  /** at most 64 characters */
  customerId?: string | null;
  /** at most 160 characters */
  name?: string | null;
  /** at most 254 characters */
  email?: string | null;
  /** at most 160 characters */
  company?: string | null;
  address?: {
    /** at most 200 characters */
    line1?: string | null;
    /** at most 200 characters */
    line2?: string | null;
    /** at most 120 characters */
    city?: string | null;
    /** at most 120 characters */
    region?: string | null;
    /** at most 32 characters */
    postalCode?: string | null;
    /** at most 80 characters */
    country?: string | null;
  } | null;
  /** at most 60 characters */
  taxId?: string | null;
  /** at most 100 items */
  lines?: Array<{
    /** at most 500 characters */
    description: string;
    qtyMilli: number;
    unitCents: number;
    /** at most 40 characters */
    taxRateId?: string | null;
  }> | null;
  pricesIncludeTax?: boolean | null;
  /** at most 2000 characters */
  notes?: string | null;
  /** at most 1000 characters */
  footer?: string | null;
}

export interface InvoicingCreateScheduleBody {
  frequency?: "week" | "month" | "quarter" | "year" | null;
  /** at most 10 characters */
  startDate?: string | null;
  endMode?: "never" | "count" | "date" | null;
  endCount?: number | null;
  /** at most 10 characters */
  endDate?: string | null;
  autoSend?: boolean | null;
  termsDays?: number | null;
  /** at most 60 characters */
  title?: string | null;
  /** at most 64 characters */
  customerId?: string | null;
  /** at most 160 characters */
  name?: string | null;
  /** at most 254 characters */
  email?: string | null;
  /** at most 160 characters */
  company?: string | null;
  address?: {
    /** at most 200 characters */
    line1?: string | null;
    /** at most 200 characters */
    line2?: string | null;
    /** at most 120 characters */
    city?: string | null;
    /** at most 120 characters */
    region?: string | null;
    /** at most 32 characters */
    postalCode?: string | null;
    /** at most 80 characters */
    country?: string | null;
  } | null;
  /** at most 60 characters */
  taxId?: string | null;
  /** at most 100 items */
  lines?: Array<{
    /** at most 500 characters */
    description: string;
    qtyMilli: number;
    unitCents: number;
    /** at most 40 characters */
    taxRateId?: string | null;
  }> | null;
  pricesIncludeTax?: boolean | null;
  /** at most 2000 characters */
  notes?: string | null;
  /** at most 1000 characters */
  footer?: string | null;
}

export interface InvoicingRecordPaymentBody {
  amountCents: number;
  method: "cash" | "bank_transfer" | "cheque" | "other";
  /** at most 10 characters */
  paidOn?: string | null;
  /** at most 500 characters */
  note?: string | null;
}

export interface InvoicingUpdateInvoiceBody {
  /** at most 10 characters */
  issueDate?: string | null;
  /** at most 10 characters */
  supplyDate?: string | null;
  /** at most 10 characters */
  dueDate?: string | null;
  termsDays?: number | null;
  /** at most 60 characters */
  title?: string | null;
  /** at most 64 characters */
  customerId?: string | null;
  /** at most 160 characters */
  name?: string | null;
  /** at most 254 characters */
  email?: string | null;
  /** at most 160 characters */
  company?: string | null;
  address?: {
    /** at most 200 characters */
    line1?: string | null;
    /** at most 200 characters */
    line2?: string | null;
    /** at most 120 characters */
    city?: string | null;
    /** at most 120 characters */
    region?: string | null;
    /** at most 32 characters */
    postalCode?: string | null;
    /** at most 80 characters */
    country?: string | null;
  } | null;
  /** at most 60 characters */
  taxId?: string | null;
  /** at most 100 items */
  lines?: Array<{
    /** at most 500 characters */
    description: string;
    qtyMilli: number;
    unitCents: number;
    /** at most 40 characters */
    taxRateId?: string | null;
  }> | null;
  pricesIncludeTax?: boolean | null;
  /** at most 2000 characters */
  notes?: string | null;
  /** at most 1000 characters */
  footer?: string | null;
}

export interface InvoicingUpdatePayLinkBody {
  /** at most 64 characters */
  slug?: string | null;
  /** at most 120 characters */
  title?: string | null;
  /** at most 2000 characters */
  description?: string | null;
  /** at most 1024 characters */
  imageUrl?: string | null;
  amountMode?: "fixed" | "custom" | null;
  amountCents?: number | null;
  minCents?: number | null;
  suggestedCents?: number | null;
  allowQuantity?: boolean | null;
  maxQuantity?: number | null;
  collectPhone?: boolean | null;
  /** at most 120 characters */
  noteLabel?: string | null;
  /** at most 1000 characters */
  thankYouMessage?: string | null;
  maxPayments?: number | null;
  /** at most 40 characters */
  expiresAt?: string | null;
  active?: boolean | null;
}

export interface InvoicingUpdateQuoteBody {
  /** at most 10 characters */
  issueDate?: string | null;
  /** at most 10 characters */
  validUntil?: string | null;
  /** at most 60 characters */
  title?: string | null;
  /** at most 64 characters */
  customerId?: string | null;
  /** at most 160 characters */
  name?: string | null;
  /** at most 254 characters */
  email?: string | null;
  /** at most 160 characters */
  company?: string | null;
  address?: {
    /** at most 200 characters */
    line1?: string | null;
    /** at most 200 characters */
    line2?: string | null;
    /** at most 120 characters */
    city?: string | null;
    /** at most 120 characters */
    region?: string | null;
    /** at most 32 characters */
    postalCode?: string | null;
    /** at most 80 characters */
    country?: string | null;
  } | null;
  /** at most 60 characters */
  taxId?: string | null;
  /** at most 100 items */
  lines?: Array<{
    /** at most 500 characters */
    description: string;
    qtyMilli: number;
    unitCents: number;
    /** at most 40 characters */
    taxRateId?: string | null;
  }> | null;
  pricesIncludeTax?: boolean | null;
  /** at most 2000 characters */
  notes?: string | null;
  /** at most 1000 characters */
  footer?: string | null;
}

export interface InvoicingUpdateScheduleBody {
  frequency?: "week" | "month" | "quarter" | "year" | null;
  /** at most 10 characters */
  startDate?: string | null;
  endMode?: "never" | "count" | "date" | null;
  endCount?: number | null;
  /** at most 10 characters */
  endDate?: string | null;
  autoSend?: boolean | null;
  termsDays?: number | null;
  /** at most 60 characters */
  title?: string | null;
  /** at most 64 characters */
  customerId?: string | null;
  /** at most 160 characters */
  name?: string | null;
  /** at most 254 characters */
  email?: string | null;
  /** at most 160 characters */
  company?: string | null;
  address?: {
    /** at most 200 characters */
    line1?: string | null;
    /** at most 200 characters */
    line2?: string | null;
    /** at most 120 characters */
    city?: string | null;
    /** at most 120 characters */
    region?: string | null;
    /** at most 32 characters */
    postalCode?: string | null;
    /** at most 80 characters */
    country?: string | null;
  } | null;
  /** at most 60 characters */
  taxId?: string | null;
  /** at most 100 items */
  lines?: Array<{
    /** at most 500 characters */
    description: string;
    qtyMilli: number;
    unitCents: number;
    /** at most 40 characters */
    taxRateId?: string | null;
  }> | null;
  pricesIncludeTax?: boolean | null;
  /** at most 2000 characters */
  notes?: string | null;
  /** at most 1000 characters */
  footer?: string | null;
}

export interface InvoicingUpdateSettingsBody {
  /** at most 160 characters */
  businessName?: string | null;
  address?: {
    /** at most 200 characters */
    line1?: string | null;
    /** at most 200 characters */
    line2?: string | null;
    /** at most 120 characters */
    city?: string | null;
    /** at most 120 characters */
    region?: string | null;
    /** at most 32 characters */
    postalCode?: string | null;
    /** at most 80 characters */
    country?: string | null;
  } | null;
  /** at most 40 characters */
  taxIdLabel?: string | null;
  /** at most 60 characters */
  taxId?: string | null;
  /** at most 254 characters */
  email?: string | null;
  /** at most 40 characters */
  phone?: string | null;
  /** at most 60 characters */
  documentTitle?: string | null;
  defaultTermsDays?: number | null;
  /** at most 1000 characters */
  footer?: string | null;
  /** at most 40 characters */
  invoiceNumberFormat?: string | null;
  /** at most 40 characters */
  quoteNumberFormat?: string | null;
  /** at most 20 items */
  taxRates?: Array<{
    /** at most 40 characters */
    id?: string | null;
    /** at most 60 characters */
    name: string;
    percentMilli: number;
  }> | null;
  pricesIncludeTax?: boolean | null;
  /** at most 64 characters */
  timeZone?: string | null;
  reminders?: {
    before?: boolean | null;
    due?: boolean | null;
    after7?: boolean | null;
    after14?: boolean | null;
  } | null;
  /** at most 254 characters */
  notifyEmail?: string | null;
}

export interface InvoicingVoidInvoiceBody {
  /** at most 300 characters */
  reason?: string | null;
}

export interface MarketplacePricePluginBody {
  pricingModel: "free" | "one_time";
  /** maximum 100000000; minimum 0 */
  priceCents?: number | null;
  /** at most 8 characters */
  currency?: string | null;
}

export interface MarketplacePriceThemeBody {
  pricingModel: "free" | "one_time";
  /** maximum 100000000; minimum 0 */
  priceCents?: number | null;
  /** at most 8 characters */
  currency?: string | null;
}

export interface MarketplaceReplyBody {
  /** at most 4000 characters; at least 1 character */
  body: string;
}

export interface MarketplaceReportBody {
  /** at most 500 characters */
  reason?: string | null;
}

export interface MarketplaceReviewPluginBody {
  /** maximum 5; minimum 1 */
  rating: number;
  /** at most 200 characters */
  title?: string | null;
  /** at most 4000 characters; at least 1 character */
  body: string;
}

export interface MarketplaceReviewThemeBody {
  /** maximum 5; minimum 1 */
  rating: number;
  /** at most 200 characters */
  title?: string | null;
  /** at most 4000 characters; at least 1 character */
  body: string;
}

export type MediaCropBody = Record<string, unknown>;

export interface MediaRemoveManyBody {
  /** each item: matches /^[a-zA-Z0-9._-]+$/; at most 200 items; at least 1 item */
  ids: string[];
}

export interface MediaReplaceBody {
  file: Blob;
}

export type MediaUpdateMetaBody = Record<string, unknown>;

export interface MediaUploadBody {
  file: Blob;
}

export interface MediaUploadFontBody {
  file: Blob;
}

export interface MessagingAudienceBody {
  /** at most 50 items */
  requiredTierIds?: string[] | null;
}

export interface MessagingModerateBody {
  status: "visible" | "held" | "removed";
}

export interface MessagingReplyBody {
  /** at least 1 character */
  body: string;
}

export interface MessagingSendBody {
  /** at least 1 character */
  body: string;
  /** at most 50 items */
  requiredTierIds?: string[] | null;
}

export interface NewsletterCreateCampaignBody {
  /** at most 255 characters; at least 1 character */
  subject: string;
  /** at most 100000 characters; at least 1 character */
  body: string;
  /** at most 64 characters */
  listId?: string | null;
  /** at most 150 characters */
  preheader?: string | null;
  /** at most 16 characters */
  layout?: string | null;
  /** at most 64 characters */
  segmentId?: string | null;
  /** at most 255 characters */
  subjectB?: string | null;
  abTest?: object | null;
}

export type NewsletterCreateListBody = Record<string, unknown>;

export interface NewsletterCreateSegmentBody {
  /** at most 120 characters; at least 1 character */
  name: string;
  rules: object;
}

export interface NewsletterCreateTemplateBody {
  /** at most 120 characters; at least 1 character */
  name: string;
  /** at most 255 characters; at least 1 character */
  subject: string;
  /** at most 150 characters */
  preheader?: string | null;
  /** at most 100000 characters; at least 1 character */
  body: string;
  /** at most 16 characters */
  layout?: string | null;
}

export type NewsletterImportSubscribersBody = Record<string, unknown>;

export interface NewsletterImportSubscribersFileBody {
  file: Blob;
}

export interface NewsletterPreviewCampaignBody {
  /** at most 255 characters */
  subject: string;
  /** at most 100000 characters */
  body: string;
  /** at most 150 characters */
  preheader?: string | null;
  /** at most 16 characters */
  layout?: string | null;
}

export type NewsletterRenameListBody = Record<string, unknown>;

export interface NewsletterScheduleCampaignBody {
  /** at most 40 characters; at least 1 character */
  scheduledAt: string;
}

export type NewsletterSetSubscriberListsBody = Record<string, unknown>;

export interface NewsletterSetSubscriberTagsBody {
  /** each item: at most 200 characters; at most 100 items */
  tags: string[];
}

export interface NewsletterTestSendCampaignBody {
  /** at most 254 characters */
  to?: string | null;
}

export interface NewsletterUpdateCampaignBody {
  /** at most 255 characters; at least 1 character */
  subject: string;
  /** at most 100000 characters; at least 1 character */
  body: string;
  /** at most 64 characters */
  listId?: string | null;
  /** at most 150 characters */
  preheader?: string | null;
  /** at most 16 characters */
  layout?: string | null;
  /** at most 64 characters */
  segmentId?: string | null;
  /** at most 255 characters */
  subjectB?: string | null;
  abTest?: object | null;
}

export interface NewsletterUpdateSegmentBody {
  /** at most 120 characters; at least 1 character */
  name: string;
  rules: object;
}

export interface PluginsFrameBody {
  /** at most 80 characters; at least 1 character */
  type: string;
}

export interface PluginsPreviewBody {
  /** at most 80 characters; at least 1 character */
  type: string;
  /** at most 80 characters */
  theme?: string | null;
  props?: object | null;
}

export interface PluginsUploadBody {
  file: Blob;
}

export interface PluginsAnalyzeBody {
  file: Blob;
}

export interface PluginsInstallBody {
  /** at most 80 characters; at least 3 characters */
  pluginId: string;
  /** at most 40 characters; at least 1 character */
  version: string;
  /** at most 64 characters */
  acknowledgedHash?: string | null;
}

export interface PluginsSubmitBody {
  file: Blob;
}

export interface PluginsUpdateListingBody {
  /** at most 80 characters */
  authorDisplayName?: string | null;
  /** at most 140 characters */
  tagline?: string | null;
  /** at most 500 characters */
  homepageUrl?: string | null;
  /** at most 500 characters */
  supportUrl?: string | null;
  /** at most 500 characters */
  docsUrl?: string | null;
  /** at most 4000 characters */
  changelog?: string | null;
}

export interface PluginsUpdatePluginBody {
  /** at most 64 characters */
  acknowledgedHash?: string | null;
}

export interface PortabilityApplyBody {
  file: Blob;
}

export interface PortabilityCrawlApplyBody {
  /** URL */
  url: string;
  /** maximum 25; minimum 1 */
  maxPages?: number | null;
}

export interface PortabilityCrawlDryRunBody {
  /** URL */
  url: string;
  /** maximum 25; minimum 1 */
  maxPages?: number | null;
}

export interface PortabilityDryRunBody {
  file: Blob;
}

export interface SitesApplyTemplateBody {
  templateId: "general" | "photographer" | "portfolio" | "personal-blog" | "resume" | "author";
}

export interface SitesCloneBody {
  /** at least 1 character */
  name: string;
  /** at least 2 characters */
  subdomain: string;
  copy?: {
    media?: boolean | null;
    reusableBlocks?: boolean | null;
    blog?: boolean | null;
    products?: boolean | null;
    subscribers?: boolean | null;
    redirects?: boolean | null;
  } | null;
}

export interface SitesCreateBody {
  /** at least 1 character */
  name: string;
  /** at least 2 characters */
  subdomain: string;
  tier?: "starter" | "basic" | "pro" | null;
  templateId?: "general" | "photographer" | "portfolio" | "personal-blog" | "resume" | "author" | null;
}

export interface SitesPublishSiteBody {
  label?: string | null;
}

export interface SitesRollbackBody {
  revisionId: string;
}

export type SitesSaveDraftBody = Record<string, unknown>;

export type SitesSchedulePublishBody = Record<string, unknown>;

export type SitesSetAccessBody = Record<string, unknown>;

export type SitesSetCaptchaSecretBody = Record<string, unknown>;

export type SitesSetMaintenanceBody = Record<string, unknown>;

export type SitesSetPageAccessBody = Record<string, unknown>;

export type SitesUpdateSettingsBody = Record<string, unknown>;

export type SitesUpsertRedirectBody = Record<string, unknown>;

export interface SupportAddMessageBody {
  /** at most 20000 characters; at least 1 character */
  body: string;
  /** at most 512 characters */
  attachmentUrl?: string | null;
  /** at most 255 characters */
  attachmentFilename?: string | null;
}

export interface SupportCreateTicketBody {
  /** at most 255 characters; at least 1 character */
  subject: string;
  /** at most 20000 characters; at least 1 character */
  body: string;
  siteId?: string | null;
  /** at most 512 characters */
  attachmentUrl?: string | null;
  /** at most 255 characters */
  attachmentFilename?: string | null;
}

export interface SupportSubmitFeatureRequestBody {
  /** at most 200 characters; at least 1 character */
  summary: string;
  /** at most 5000 characters */
  details?: string | null;
  siteId?: string | null;
}

export interface SupportUploadScreenshotBody {
  file: Blob;
}

export interface ThemesApplyBody {
  /** at most 80 characters; at least 3 characters */
  slug: string;
  /** at most 40 characters; at least 1 character */
  version: string;
  includeStarterContent?: boolean | null;
}

export interface ThemesExtractFromUrlBody {
  /** at most 2048 characters; at least 4 characters */
  url: string;
}

export interface ThemesSubmitBody {
  /** at most 80 characters; at least 3 characters */
  slug: string;
  /** at most 40 characters; at least 1 character */
  version: string;
  /** at most 80 characters; at least 2 characters */
  name: string;
  /** at most 500 characters */
  description?: string | null;
  tokens: object;
  /** at most 50000 characters */
  customCss?: string | null;
  /** at most 100000 characters */
  systemCss?: string | null;
  /** at most 200000 characters */
  layoutHtml?: string | null;
  /** at most 80 characters */
  authorDisplayName?: string | null;
  /** at most 140 characters */
  tagline?: string | null;
  /** at most 500 characters */
  homepageUrl?: string | null;
  /** at most 500 characters */
  supportUrl?: string | null;
  /** at most 500 characters */
  docsUrl?: string | null;
  /** at most 500 characters */
  iconUrl?: string | null;
  /** each item: at most 500 characters; at most 8 items */
  screenshotUrls?: string[] | null;
  /** at most 4000 characters */
  changelog?: string | null;
  category?: "business" | "portfolio" | "blog" | "personal" | "store" | "campaign" | "other" | null;
}

export interface ThemesSubmitPackageBody {
  file: Blob;
}

export interface ThemesUpdateListingBody {
  /** at most 80 characters */
  authorDisplayName?: string | null;
  /** at most 140 characters */
  tagline?: string | null;
  /** at most 500 characters */
  homepageUrl?: string | null;
  /** at most 500 characters */
  supportUrl?: string | null;
  /** at most 500 characters */
  docsUrl?: string | null;
  /** at most 500 characters */
  iconUrl?: string | null;
  /** each item: at most 500 characters; at most 8 items */
  screenshotUrls?: string[] | null;
  /** at most 4000 characters */
  changelog?: string | null;
}

export interface ThemesUploadCustomBody {
  file: Blob;
}

export interface WebhooksCreateBody {
  /** at most 2048 characters */
  url: string;
  /** at most 20 items */
  events?: string[] | null;
}

export interface WebhooksUpdateBody {
  /** at most 2048 characters */
  url?: string | null;
  /** at most 20 items */
  events?: string[] | null;
  active?: boolean | null;
}
