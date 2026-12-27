type SeoIssueSeverity = "error" | "warning" | "notice";
type SeoIssueType = "broken_link" | "missing_anchor" | "unpublished_link" | "scheduled_link" | "trashed_link" | "redirect_chain" | "redirect_loop" | "broken_external_link" | "external_link_unreachable" | "private_link" | "missing_title" | "title_length" | "duplicate_title" | "missing_description" | "description_length" | "duplicate_description" | "missing_h1" | "multiple_h1" | "missing_alt" | "image_link_no_text" | "noindex_in_sitemap" | "missing_from_sitemap" | "oversized_image" | "missing_canonical" | "missing_og_image" | "large_page";
interface SeoIssue {
    key: string;
    severity: SeoIssueSeverity;
    type: SeoIssueType;
    pagePath: string;
    pageTitle: string;
    target: string | null;
    message: string;
    fix: string;
    location: {
        area: "page" | "post" | "site";
        pageId: string | null;
        postId: string | null;
        moduleId: string | null;
        panel: "content" | "seo" | "settings" | "header" | "footer" | null;
    };
}
interface SeoHealthSummary {
    pagesChecked: number;
    pagesSkipped: number;
    linksChecked: number;
    externalChecked: number;
    externalSkipped: number;
    errors: number;
    warnings: number;
    notices: number;
    newErrors: number;
    issuesTruncated: boolean;
    partial?: boolean;
}
interface SeoHealthReport {
    id: string;
    trigger: "manual" | "scheduled";
    status: "completed" | "failed";
    startedAt: string;
    finishedAt: string;
    failureReason: string | null;
    summary: SeoHealthSummary;
}
interface SeoHealthOverview {
    running: boolean;
    published: boolean;
    nextScheduledAt: string | null;
    canRunAt: string | null;
    latest: (SeoHealthReport & {
        issues: SeoIssue[];
    }) | null;
    history: SeoHealthReport[];
}

interface AppCatalogEntry {
    id: string;
    name: string;
    tagline: string;
    description: string;
    hasPreview?: boolean;
}
interface SiteAppEntry extends AppCatalogEntry {
    icon: string;
    installed: boolean;
    available: boolean;
    unavailableReason: string | null;
    workspace: {
        view: string;
        label: string;
    } | null;
    blockTypes: string[];
}
interface AppInstallResult {
    appId: string;
    installed: boolean;
}

type DonationFrequency = "once" | "month" | "year";
type DonationInterval = "month" | "year";
type DonationStatus = "pending" | "paid" | "expired";
type DonationRefundStatus = "none" | "pending" | "succeeded" | "failed";
type DonationsNotReadyReason = "platform_off" | "store_off" | "no_account" | "onboarding" | "disconnected";
interface DonationSettings {
    siteId: string;
    orgName: string;
    notifyEmail: string;
    feeCoverEnabled: boolean;
    feeCoverPercentBps: number;
    feeCoverFixedCents: number;
    recurringIntervals: DonationInterval[];
    maxGiftCents: number;
    charityMode: "none" | "registered";
    charityLegalName: string;
    charityCountry: string;
    charityRegistration: string;
    receiptStatement: string;
    charityConfirmedAt: string | null;
    charityConfirmedBy: string | null;
    charityAvailable: boolean;
    updatedAt: string;
}
interface DonationTotals {
    raisedCents: number;
    giftCount: number;
    donorCount: number;
}
interface DonationCampaign {
    id: string;
    siteId: string;
    title: string;
    description: string;
    goalCents: number | null;
    currency: string;
    presetAmounts: number[];
    minCents: number;
    allowRecurring: boolean;
    defaultFrequency: DonationFrequency;
    startsAt: string | null;
    endsAt: string | null;
    showGoal: boolean;
    showDonorCount: boolean;
    active: boolean;
    sortOrder: number;
    createdAt: string;
    updatedAt: string;
    totals: DonationTotals;
}
interface DonationsReadiness {
    ready: boolean;
    reason: DonationsNotReadyReason | null;
    feeBps: number;
}
interface DonationsOverview {
    settings: DonationSettings;
    readiness: DonationsReadiness;
    campaigns: DonationCampaign[];
    activeRecurring: number;
    storeCurrency: string;
}
interface Donation {
    id: string;
    siteId: string;
    campaignId: string;
    campaignTitle: string;
    recurringId: string | null;
    frequency: DonationFrequency;
    status: DonationStatus;
    giftCents: number;
    coverCents: number;
    totalCents: number;
    currency: string;
    applicationFeeCents: number;
    refundedCents: number;
    refundStatus: DonationRefundStatus;
    refundRequestedCents: number;
    refundAttempts: number;
    refundNextAttemptAt: string | null;
    refundRef: string | null;
    refundError: string | null;
    refundedAt: string | null;
    donorName: string;
    donorEmail: string;
    customerId: string | null;
    message: string;
    hideName: boolean;
    receiptNumber: string | null;
    receiptEmailedAt: string | null;
    source: "site" | "restore";
    createdAt: string;
    paidAt: string | null;
    hasReceipt: boolean;
}
interface RecurringDonation {
    id: string;
    siteId: string;
    campaignId: string;
    campaignTitle: string;
    donorName: string;
    donorEmail: string;
    customerId: string | null;
    message: string;
    hideName: boolean;
    giftCents: number;
    coverCents: number;
    amountCents: number;
    currency: string;
    interval: DonationInterval;
    status: string;
    live: boolean;
    stripeSubscriptionId: string | null;
    currentPeriodEnd: string | null;
    canceledAt: string | null;
    cancelledBy: "donor" | "owner" | "stripe" | "erasure" | null;
    failureNoticeSentAt: string | null;
    source: "site" | "restore";
    createdAt: string;
}
interface RecurringDonationsPage {
    recurring: RecurringDonation[];
    total: number;
    limit: number;
    offset: number;
}
interface DonationListPage {
    donations: Donation[];
    nextOffset: number | null;
    total: number;
}
interface DonationDetail {
    donation: Donation;
    recurring: RecurringDonation | null;
}

type PayLinkAmountMode = "fixed" | "custom";
type InvoiceStatus = "draft" | "open" | "paid" | "void";
type InvoiceDisplayState = "draft" | "open" | "overdue" | "partly_paid" | "paid" | "void";
type QuoteStatus = "draft" | "sent" | "accepted" | "declined" | "void";
type QuoteDisplayState = QuoteStatus | "expired";
type InvoicePaymentMethod = "online" | "cash" | "bank_transfer" | "cheque" | "other";
type InvoiceRefundStatus = "none" | "pending" | "succeeded" | "failed";
type InvoiceScheduleFrequency = "week" | "month" | "quarter" | "year";
type InvoiceScheduleEndMode = "never" | "count" | "date";
type InvoiceScheduleStatus = "active" | "paused" | "ended";
type InvoicingNotReadyReason = "platform_off" | "store_off" | "no_account" | "onboarding" | "disconnected";
interface InvoiceAddress {
    line1: string;
    line2: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
}
interface InvoiceTaxRate {
    id: string;
    name: string;
    percentMilli: number;
}
interface InvoiceReminderSettings {
    before: boolean;
    due: boolean;
    after7: boolean;
    after14: boolean;
}
interface InvoiceSettings {
    siteId: string;
    businessName: string;
    address: InvoiceAddress;
    taxIdLabel: string;
    taxId: string;
    email: string;
    phone: string;
    documentTitle: string;
    defaultTermsDays: number;
    footer: string;
    invoiceNumberFormat: string;
    quoteNumberFormat: string;
    nextInvoiceSeq: number;
    nextQuoteSeq: number;
    taxRates: InvoiceTaxRate[];
    pricesIncludeTax: boolean;
    timeZone: string;
    reminders: InvoiceReminderSettings;
    notifyEmail: string;
    createdAt: string;
    updatedAt: string;
}
interface InvoicingReadiness {
    ready: boolean;
    reason: InvoicingNotReadyReason | null;
    feeBps: number;
}
interface InvoicingOverview {
    installed: true;
    readiness: InvoicingReadiness;
    currency: string;
    settings: InvoiceSettings;
    counts: {
        draft: number;
        open: number;
        overdue: number;
        outstandingCents: number;
    };
}
interface PayLink {
    id: string;
    siteId: string;
    slug: string;
    title: string;
    description: string;
    imageUrl: string;
    amountMode: PayLinkAmountMode;
    amountCents: number | null;
    minCents: number;
    suggestedCents: number | null;
    currency: string;
    allowQuantity: boolean;
    maxQuantity: number;
    collectPhone: boolean;
    noteLabel: string;
    thankYouMessage: string;
    maxPayments: number | null;
    paymentsCount: number;
    expiresAt: string | null;
    active: boolean;
    createdBy: string;
    createdAt: string;
    updatedAt: string;
    path: string;
    url: string;
    open: boolean;
    closedReason: "off" | "expired" | "limit" | null;
}
interface InvoiceLine {
    description: string;
    qtyMilli: number;
    unitCents: number;
    taxRateId: string | null;
    taxName: string;
    taxPercentMilli: number;
    amountCents: number;
    taxCents: number;
}
interface InvoiceTaxBreakdown {
    rateId: string;
    name: string;
    percentMilli: number;
    netCents: number;
    taxCents: number;
}
interface InvoiceDocumentFields {
    customerId: string | null;
    name: string;
    email: string;
    company: string;
    address: InvoiceAddress;
    taxId: string;
    title: string;
    currency: string;
    lines: InvoiceLine[];
    pricesIncludeTax: boolean;
    subtotalCents: number;
    taxCents: number;
    totalCents: number;
    taxBreakdown: InvoiceTaxBreakdown[];
    notes: string;
    footer: string;
}
interface InvoicePayment {
    id: string;
    siteId: string;
    invoiceId: string;
    method: InvoicePaymentMethod;
    amountCents: number;
    currency: string;
    paymentRef: string | null;
    paymentIntentRef: string | null;
    paymentAccountRef: string | null;
    applicationFeeCents: number;
    refundedCents: number;
    refundStatus: InvoiceRefundStatus;
    refundRequestedCents: number;
    refundAttempts: number;
    refundNextAttemptAt: string | null;
    refundRef: string | null;
    refundError: string | null;
    refundedAt: string | null;
    late: boolean;
    paidAt: string;
    recordedBy: string | null;
    note: string;
    source: "site" | "restore";
    createdAt: string;
}
interface Invoice extends InvoiceDocumentFields {
    id: string;
    siteId: string;
    number: string | null;
    status: InvoiceStatus;
    state: InvoiceDisplayState;
    url: string | null;
    issueDate: string | null;
    supplyDate: string | null;
    dueDate: string | null;
    termsDays: number;
    paidCents: number;
    refundedCents: number;
    balanceCents: number;
    tokenEpoch: number;
    openSessionRef: string | null;
    openSessionAmountCents: number;
    sentAt: string | null;
    viewedAt: string | null;
    paidAt: string | null;
    voidedAt: string | null;
    voidReason: string | null;
    quoteId: string | null;
    scheduleId: string | null;
    scheduleSeq: number | null;
    remindersSent: Array<"before" | "due" | "after7" | "after14">;
    nextReminderAt: string | null;
    lastManualReminderAt: string | null;
    source: "site" | "restore";
    createdBy: string;
    createdAt: string;
    updatedAt: string;
    payments?: InvoicePayment[];
}
interface InvoicesPage {
    invoices: Invoice[];
    total: number;
    limit: number;
    offset: number;
}
interface QuotesPage {
    quotes: Quote[];
    total: number;
    limit: number;
    offset: number;
}
interface Quote extends InvoiceDocumentFields {
    id: string;
    siteId: string;
    number: string | null;
    status: QuoteStatus;
    state: QuoteDisplayState;
    url: string | null;
    issueDate: string | null;
    validUntil: string | null;
    tokenEpoch: number;
    sentAt: string | null;
    viewedAt: string | null;
    acceptedAt: string | null;
    acceptedName: string | null;
    declinedAt: string | null;
    declineReason: string | null;
    voidedAt: string | null;
    invoiceId: string | null;
    source: "site" | "restore";
    createdBy: string;
    createdAt: string;
    updatedAt: string;
}
interface InvoiceScheduleTemplate {
    customerId: string | null;
    name: string;
    email: string;
    company: string;
    address: InvoiceAddress;
    taxId: string;
    title: string;
    currency: string;
    lines: Array<{
        description: string;
        qtyMilli: number;
        unitCents: number;
        taxRateId: string | null;
    }>;
    pricesIncludeTax: boolean;
    termsDays: number;
    notes: string;
    footer: string;
}
interface InvoiceSchedulesPage {
    schedules: InvoiceSchedule[];
    total: number;
    limit: number;
    offset: number;
}
interface InvoiceSchedule {
    id: string;
    siteId: string;
    template: InvoiceScheduleTemplate;
    frequency: InvoiceScheduleFrequency;
    startDate: string;
    anchorDay: number;
    nextIssueDate: string;
    endMode: InvoiceScheduleEndMode;
    endCount: number | null;
    endDate: string | null;
    issuedCount: number;
    autoSend: boolean;
    status: InvoiceScheduleStatus;
    lastIssuedAt: string | null;
    source: "site" | "restore";
    createdBy: string;
    createdAt: string;
    updatedAt: string;
}

type LoyaltyExpiryMonths = 6 | 12 | 24;
type LoyaltyLedgerKind = "earn" | "release" | "redeem" | "clawback" | "expire" | "adjust" | "erased";
interface LoyaltySettings {
    earnPointsPerUnit: number;
    redeemPointsPerUnit: number;
    rewardAmounts: number[];
    pendingDays: number;
    expiryMonths: LoyaltyExpiryMonths | null;
    expiryEnforced: boolean;
    termsText: string;
    complianceAcceptedBy: string | null;
    complianceAcceptedAt: string | null;
    currency: string;
}
interface LoyaltySummary {
    accounts: number;
    availablePoints: number;
    pendingPoints: number;
    availableValueCents: number;
    pendingValueCents: number;
    redeemPointsPerUnit: number;
    currency: string;
}
interface LoyaltyReportMonth {
    month: string;
    earned: number;
    released: number;
    redeemed: number;
    creditIssuedCents: number;
    clawedBack: number;
    expired: number;
    added: number;
    takenOff: number;
    erased: number;
    availableEnd: number;
    availableValueEndCents: number;
    pendingEnd: number;
    pendingValueEndCents: number;
}
interface LoyaltyReport {
    currency: string;
    redeemPointsPerUnit: number;
    availablePoints: number;
    availableValueCents: number;
    pendingPoints: number;
    pendingValueCents: number;
    creditIssuedCents: number;
    months: LoyaltyReportMonth[];
}
interface LoyaltyAccount {
    availablePoints: number;
    pendingPoints: number;
    lifetimePoints: number;
    nextReleaseAt: string | null;
    lastActivityAt: string | null;
    expiresOn: string | null;
    expiryWarnedAt: string | null;
}
interface LoyaltyLedgerEntry {
    id: string;
    kind: LoyaltyLedgerKind;
    points: number;
    pendingPoints: number;
    orderId: string | null;
    refundId: string | null;
    availableAt: string | null;
    reason: string;
    actorUserId: string | null;
    createdAt: string;
}
interface LoyaltyCustomer {
    customerId: string;
    account: LoyaltyAccount;
    availableValueCents: number;
    currency: string;
    ledger: LoyaltyLedgerEntry[];
}

type EventLocalTime = {
    date: string;
    time: string;
};
type EventAttendance = "in_person" | "online" | "mixed";
type EventStatus = "draft" | "published" | "cancelled";
type EventOrderStatus = "pending_payment" | "confirmed" | "cancelled" | "expired";
type EventRefundStatus = "none" | "pending" | "succeeded" | "failed";
type EventCancelledBy = "customer" | "owner" | "event_cancelled";
type EventTicketStatus = "valid" | "cancelled";
type EventPaymentsNotReadyReason = "platform_off" | "store_off" | "no_account" | "onboarding" | "disconnected";
interface EventSettings {
    timeZone: string;
    timeZoneLabel: string;
    notifyEmail: string;
    reminderHours: number;
    paidCancelWindowHours: number | null;
    askAttendeeNames: boolean;
    askPhone: boolean;
    maxTicketsPerOrder: number;
    feed: {
        active: boolean;
        createdAt: string | null;
    };
}
interface EventPayments {
    ready: boolean;
    reason: EventPaymentsNotReadyReason | null;
    feeBps: number;
}
interface EventCounts {
    sold: number;
    checkedIn: number;
    orders: number;
    byType: Record<string, number>;
}
interface EventView {
    id: string;
    slug: string;
    title: string;
    summary: string;
    description: string;
    imageUrl: string;
    startUtc: string;
    endUtc: string;
    timeZone: string;
    timeZoneLabel: string;
    start: EventLocalTime;
    end: EventLocalTime;
    venueName: string;
    address: string;
    attendance: EventAttendance;
    onlineUrl: string;
    capacity: number | null;
    salesEndUtc: string | null;
    salesEnd: EventLocalTime | null;
    status: EventStatus;
    sequence: number;
    cancelledAt: string | null;
    cancelReason: string | null;
    createdAt: string;
    updatedAt: string;
    url: string | null;
    paid: boolean;
    counts: EventCounts;
}
interface EventTicketType {
    id: string;
    eventId: string;
    name: string;
    description: string;
    priceCents: number;
    currency: string;
    price: string;
    capacity: number | null;
    salesStartUtc: string | null;
    salesEndUtc: string | null;
    salesStart: EventLocalTime | null;
    salesEnd: EventLocalTime | null;
    maxPerOrder: number | null;
    active: boolean;
    sortOrder: number;
    sold: number;
    removable: boolean;
}
interface EventDetail {
    event: EventView;
    ticketTypes: EventTicketType[];
}
interface EventTicket {
    id: string;
    ticketTypeId: string;
    typeName: string;
    attendeeName: string;
    codeLast4: string;
    status: EventTicketStatus;
    checkedInAt: string | null;
    checkedInBy: string | null;
}
interface EventOrder {
    id: string;
    eventId: string;
    status: EventOrderStatus;
    source: "site" | "owner" | "restore";
    buyerName: string;
    buyerEmail: string;
    buyerPhone: string;
    ticketCount: number;
    currency: string;
    amountCents: number;
    paidCents: number;
    amount: string;
    paid: string;
    refundStatus: EventRefundStatus;
    refundedCents: number;
    refunded: string | null;
    refundError: string | null;
    createdAt: string;
    paidAt: string | null;
    cancelledAt: string | null;
    cancelledBy: EventCancelledBy | null;
    cancelReason: string | null;
    tickets: EventTicket[];
}
interface EventDoorTicket {
    id: string;
    orderId: string;
    attendeeName: string;
    typeName: string;
    codeLast4: string;
    status: EventTicketStatus;
    checkedInAt: string | null;
    checkedInBy: string | null;
}
interface EventDoor {
    event: {
        id: string;
        title: string;
        startUtc: string;
        endUtc: string;
        timeZone: string;
        start: EventLocalTime;
        end: EventLocalTime;
    };
    checkInOpen: boolean;
    opensAt: string;
    closesAt: string;
    totals: {
        tickets: number;
        checkedIn: number;
    };
    tickets: EventDoorTicket[];
}
type EventCheckInResultKind = "checked_in" | "already_checked_in" | "cancelled" | "other_event" | "not_found" | "closed";
interface EventCheckInResult {
    result: EventCheckInResultKind;
    message: string;
    ticket: EventDoorTicket | null;
}
interface EventCancelPreview {
    orders: number;
    paidOrders: number;
    refundCents: number;
    refund: string | null;
    currency: string;
}

interface BookingInterval {
    start: string;
    end: string;
}
type BookingWeekday = "0" | "1" | "2" | "3" | "4" | "5" | "6";
type BookingWeeklyHours = Partial<Record<BookingWeekday, BookingInterval[]>>;
type BookingPaymentMode = "free" | "full" | "deposit";
type BookingDepositType = "fixed" | "percent";
interface BookingSettings {
    siteId: string;
    timeZone: string;
    slotIntervalMinutes: number;
    minNoticeMinutes: number;
    maxAdvanceDays: number;
    cancelWindowHours: number;
    reminderHours: number;
    notifyEmail: string;
    feedIncludesContact: boolean;
    updatedAt: string | null;
    feedCreatedAt: string | null;
}
interface BookingService {
    id: string;
    siteId: string;
    name: string;
    description: string;
    durationMinutes: number;
    bufferBeforeMinutes: number;
    bufferAfterMinutes: number;
    location: string;
    priceCents: number;
    currency: string;
    paymentMode: BookingPaymentMode;
    depositType: BookingDepositType;
    depositValue: number;
    capacity: number;
    waitlistEnabled?: boolean;
    staffIds: string[];
    active: boolean;
    sortOrder: number;
    createdAt: string;
    updatedAt: string;
}
interface BookingStaff {
    id: string;
    siteId: string;
    name: string;
    email: string;
    bio: string;
    photoUrl: string;
    weeklyHours: BookingWeeklyHours;
    active: boolean;
    sortOrder: number;
    createdAt: string;
    updatedAt: string;
}
interface BookingTimeOff {
    id: string;
    siteId: string;
    staffId: string;
    date: string;
    intervals: BookingInterval[];
    note: string;
    createdAt: string;
}
interface BookingSlot {
    startUtc: string;
    endUtc: string;
    localDate: string;
    localTime: string;
    staffIds: string[];
    seatsLeft?: number;
    staffSeatsLeft?: Record<string, number>;
}
interface BookingAvailabilityPreview {
    timeZone: string;
    slots: BookingSlot[];
    truncated: boolean;
}
type BookingStatus = "pending_payment" | "confirmed" | "cancelled" | "expired" | "completed" | "no_show";
type BookingRefundStatus = "none" | "pending" | "succeeded" | "failed";
type BookingPaymentState = "free" | "paid" | "deposit_due" | "balance_paid";
type BookingPaymentsNotReadyReason = "platform_off" | "store_off" | "no_account" | "onboarding" | "disconnected";
interface BookingPayments {
    ready: boolean;
    reason: BookingPaymentsNotReadyReason | null;
    feeBps: number;
    upcomingPaidBookings: number;
}
interface Booking {
    id: string;
    siteId: string;
    serviceId: string;
    staffId: string;
    startUtc: string;
    endUtc: string;
    bufferBeforeMinutes: number;
    bufferAfterMinutes: number;
    status: BookingStatus;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    notes: string;
    customerId: string | null;
    serviceName: string;
    staffName: string;
    timeZone: string;
    manageTokenExpiresAt: string;
    source: "site" | "restore";
    createdAt: string;
    cancelledAt: string | null;
    cancelledBy: "customer" | "owner" | null;
    cancelReason: string | null;
    reminderSentAt: string | null;
    remindAt: string | null;
    rescheduleCount?: number;
    rescheduledAt?: string | null;
    rescheduledBy?: "customer" | "owner" | null;
    paymentMode: BookingPaymentMode;
    currency: string;
    priceCents: number;
    chargeCents: number;
    paidCents: number;
    balanceDueCents: number;
    balancePaidAt: string | null;
    balancePaidBy: string | null;
    applicationFeeCents: number;
    holdExpiresAt: string | null;
    paidAt: string | null;
    confirmationEmailedAt: string | null;
    refundStatus: BookingRefundStatus;
    refundRequestedCents: number;
    refundedCents: number;
    refundError: string | null;
    refundedAt: string | null;
    refundAttempts: number;
    refundNextAttemptAt: string | null;
    paymentState: BookingPaymentState;
    capacity?: number;
    seatsTaken?: number;
    waitlistCount?: number;
    packageId?: string | null;
}
type BookingPackageStatus = "active" | "used" | "expired" | "revoked";
interface BookingPackage {
    id: string;
    title: string;
    status: BookingPackageStatus;
    statusLabel: string;
    sessionsTotal: number;
    sessionsLeft: number;
    expiresAt: string | null;
    expires: string | null;
    serviceIds: string[];
    services: string[];
    createdAt: string;
    customerId: string;
    customerName: string;
    customerEmail: string;
    orderId: string | null;
    productId: string;
}
interface BookingClassAttendee {
    bookingId: string;
    status: BookingStatus;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    notes: string;
    paymentState: BookingPaymentState;
    createdAt: string;
}
interface BookingClass {
    serviceId: string;
    serviceName: string;
    staffId: string;
    staffName: string;
    startUtc: string;
    endUtc: string;
    timeZone: string;
    capacity: number;
    seatsTaken: number;
    attendees: BookingClassAttendee[];
    waitlistEnabled?: boolean;
    waitlist?: BookingWaitlistEntry[];
}
type BookingWaitlistStatus = "waiting" | "offered" | "claimed" | "expired" | "left" | "removed" | "closed";
interface BookingWaitlistEntry {
    id: string;
    name: string;
    email: string;
    status: BookingWaitlistStatus;
    createdAt: string;
    offerExpiresAt: string | null;
}
interface BookingListPage {
    bookings: Booking[];
    nextCursor: string | null;
}

type CourseStatus = "draft" | "published" | "archived";
type CourseAccess = "free" | "tiers" | "purchase" | "tiers_or_purchase";
type CourseEnrolmentSource = "free" | "tier" | "purchase" | "owner";
type CourseEnrolmentStatus = "active" | "revoked" | "refunded" | "pending_payment";
type CourseRefundStatus = "none" | "pending" | "succeeded" | "failed";
type CoursePaymentsNotReadyReason = "platform_off" | "store_off" | "no_account" | "onboarding" | "disconnected";
interface CourseSettings {
    timeZone: string;
    notifyEmail: string;
    unlockEmails: boolean;
}
interface CourseSummary {
    id: string;
    slug: string;
    title: string;
    description: string;
    imageUrl: string;
    status: CourseStatus;
    access: CourseAccess;
    requiredTierIds: string[];
    priceCents: number;
    currency: string;
    landingPageId: string | null;
    moduleCount: number;
    lessonCount: number;
    studentCount: number;
    enrolmentCount: number;
    createdAt: string;
    updatedAt: string;
}
interface CourseLesson {
    id: string;
    pageId: string;
    moduleId: string;
    title: string;
    slug: string;
    missing: boolean;
    preview: boolean;
    required: boolean;
    completions: number;
}
interface CourseModule {
    id: string;
    title: string;
    dripDays: number;
    lessons: CourseLesson[];
}
interface CourseDetail extends CourseSummary {
    modules: CourseModule[];
}
interface CourseLimits {
    lessonsPerCourse: number;
    lessonsPerSite: number;
    siteLessons: number;
    documentBytes: number;
    documentLimitBytes: number;
}
interface CourseList {
    settings: CourseSettings;
    courses: CourseSummary[];
    limits: CourseLimits;
    payments: {
        ready: boolean;
        reason?: CoursePaymentsNotReadyReason | null;
        feeBps: number;
    };
}
interface CourseStudent {
    id: string;
    courseId: string;
    courseTitle: string;
    customerId: string;
    name: string;
    email: string;
    source: CourseEnrolmentSource;
    status: CourseEnrolmentStatus;
    enrolledAt: string | null;
    completedAt: string | null;
    percent: number;
    completedLessons: number;
    requiredLessons: number;
    amountCents: number;
    currency: string;
    paidAt: string | null;
    refundStatus: CourseRefundStatus;
    refundedCents: number;
    entitled: boolean;
}

declare const CMS_FIELD_TYPES: readonly ["text", "longText", "richText", "number", "date", "image", "link", "switch", "choice"];
type CmsFieldType = (typeof CMS_FIELD_TYPES)[number];
declare const CMS_ITEM_STATUSES: readonly ["draft", "published"];
type CmsItemStatus = (typeof CMS_ITEM_STATUSES)[number];
interface CmsField {
    key: string;
    label: string;
    type: CmsFieldType;
    required: boolean;
    choices?: string[];
}
type CmsValues = Record<string, string | number | boolean>;
interface CmsItemForRender {
    id: string;
    slug: string;
    title: string;
    coverImageUrl: string;
    seoTitle: string;
    seoDescription: string;
    values: CmsValues;
    sortOrder: number;
    publishedAt: string | null;
    updatedAt: string;
}
interface CmsItemForRender {
    id: string;
    slug: string;
    title: string;
    coverImageUrl: string;
    seoTitle: string;
    seoDescription: string;
    values: CmsValues;
    sortOrder: number;
    publishedAt: string | null;
    updatedAt: string;
}
interface CmsCollectionForRender {
    id: string;
    slug: string;
    name: string;
    description: string;
    fields: CmsField[];
    titleField: string;
    items: CmsItemForRender[];
}
interface CmsCollectionForRender {
    id: string;
    slug: string;
    name: string;
    description: string;
    fields: CmsField[];
    titleField: string;
    items: CmsItemForRender[];
}

type CommerceUnits = "metric" | "imperial";
declare const TIER_MEDIA_QUOTAS_BYTES: {
    readonly starter: number;
    readonly basic: number;
    readonly pro: number;
};
type PlanTier = keyof typeof TIER_MEDIA_QUOTAS_BYTES;

interface CmsCollection {
    id: string;
    slug: string;
    name: string;
    description: string;
    fields: CmsField[];
    titleField: string;
    itemCount: number;
    publishedCount: number;
    createdAt: string;
    updatedAt: string;
}
interface CmsCollectionList {
    collections: CmsCollection[];
    limits: {
        collectionsPerSite: number;
        itemsPerCollection: number;
        itemsPerSite: number;
        siteItems: number;
    };
}
interface CmsItem {
    id: string;
    collectionId: string;
    slug: string;
    status: CmsItemStatus;
    title: string;
    values: CmsValues;
    seoTitle: string;
    seoDescription: string;
    coverImageUrl: string;
    sortOrder: number;
    publishedAt: string | null;
    createdAt: string;
    updatedAt: string;
}
interface CmsItemPage {
    items: CmsItem[];
    total: number;
    limit: number;
    offset: number;
}
type CmsSaveResult<T> = T & {
    liveUpdating: boolean;
};
interface CmsPreviewData {
    collections: CmsCollectionForRender[];
}

interface BlogPost {
    id: string;
    siteId: string;
    slug: string;
    title: string;
    excerpt: string;
    body: string;
    status: "draft" | "scheduled" | "published";
    tags: string[];
    categories: string[];
    /** Optional featured image URL, shown on list cards + the post page (Phase 19). */
    featuredImageUrl?: string;
    publishedAt: string | null;
    createdAt: string;
    updatedAt: string;
    /** Author byline id (P-marketing M6). */
    authorId?: string;
    /** P-publish-email — email this post to subscribers when it goes live (opt-in per post). */
    emailOnPublish?: boolean;
    /** P-publish-email — id of the campaign auto-sent on publish; set = already emailed. */
    emailedCampaignId?: string | null;
    /** P-sections — the section this post is filed under (at most one); null = unfiled. */
    sectionId?: string | null;
    commentsDisabled?: boolean;
    shareOnPublish?: boolean;
    shareText?: string | null;
    tableOfContents?: boolean;
    featured?: boolean;
    seo?: ContentSeo;
}
interface ContentSeo {
    title?: string;
    description?: string;
    ogImage?: string;
    noIndex?: boolean;
}
type BulkPostOp = "publish" | "unpublish" | "delete" | "author" | "feature" | "unfeature";
interface BulkPostsResult {
    ok: boolean;
    op: BulkPostOp;
    updated: string[];
    skipped: Array<{
        id: string;
        title: string;
        message: string;
    }>;
    liveUpdating: boolean;
}
interface BlogPostRevisionSnapshot {
    title: string;
    slug: string;
    excerpt: string;
    body: string;
    status: BlogPost["status"];
    publishedAt: string | null;
    tags: string[];
    categories: string[];
    featuredImageUrl: string | null;
    authorId: string | null;
    coAuthorIds: string[];
    sectionId: string | null;
}
interface BlogPostRevisionSummary {
    id: string;
    siteId: string;
    postId: string;
    createdAt: string;
    savedByUserId: string | null;
    savedByName: string | null;
    restoredFromRevisionId: string | null;
    title: string;
    status: BlogPost["status"];
}
interface BlogPostRevision extends Omit<BlogPostRevisionSummary, "title" | "status"> {
    snapshot: BlogPostRevisionSnapshot;
}
interface ManagedComment {
    id: string;
    postId: string;
    postTitle: string;
    parentId: string | null;
    authorName: string;
    authorEmail?: string;
    isGuest: boolean;
    body: string;
    createdAt: string;
    status: "visible" | "held" | "removed";
    spamScore: number;
    reportCount: number;
    reportReasons: string[];
}
interface ManagedCommentsPage {
    comments: ManagedComment[];
    total: number;
    reviewTotal: number;
    limit: number;
    offset: number;
}
/**
 * P-sections — one named slice of a site's publication: its own archive page, its own RSS
 * feed, and optionally its own newsletter audience. Carries no access control; a post's gate
 * stays on its own access record.
 */
interface BlogSection {
    id: string;
    siteId: string;
    slug: string;
    title: string;
    description: string;
    /** The subscriber list this section's publish-emails target; null = every subscriber. */
    subscriberListId: string | null;
    createdAt: string;
    updatedAt: string;
}
/** P-polls — a single-choice poll attached to a post (at most one per post). */
interface Poll {
    id: string;
    siteId: string;
    postId: string;
    question: string;
    /** Server-assigned option ids — a vote stores the id, so relabelling keeps the tally. */
    options: Array<{
        id: string;
        label: string;
    }>;
    status: "open" | "closed";
    closesAt: string | null;
    resultsVisibility: "always" | "after_vote" | "after_close";
    /** Membership tiers entitled to vote; empty = anyone. */
    requiredTierIds: string[];
    createdAt: string;
    updatedAt: string;
}
/** P-marketing M6 — a blog author. */
interface BlogAuthor {
    id: string;
    siteId: string;
    name: string;
    slug: string;
    bio: string;
    avatarUrl?: string;
    createdAt: string;
}

type ProductType = "physical" | "digital";
type ProductStatus = "draft" | "active";
type OrderStatus = "pending" | "paid" | "canceled" | "refunded";
/**
 * G37 — an order is derived from its shipments: "unfulfilled" (nothing shipped),
 * "partially_shipped" (some but not all line quantity shipped), "fulfilled" (everything
 * shipped). The legacy binary "Mark fulfilled" flow still writes "fulfilled"/"unfulfilled".
 */
type FulfillmentStatus = "unfulfilled" | "partially_shipped" | "fulfilled";
/**
 * G37 — one order line + the quantity of it a single shipment covers. G140: the line is
 * named by product + variant, never by a position in the order's `items` array — a
 * post-purchase edit splices that array, and a stored index then means a different product.
 */
interface ShipmentItem {
    productId: string;
    /** The purchased variant; absent/null for a simple (no-variant) product. */
    variantId?: string | null;
    /** Quantity of that line shipped in this shipment (>= 1). */
    qty: number;
}
/** G37 — a split/partial shipment against specific order lines, with its own carrier. */
interface Shipment {
    id: string;
    siteId: string;
    orderId: string;
    carrier: string;
    trackingNumber: string;
    /** ISO 8601 timestamp this shipment was dispatched. */
    shippedAt: string;
    items: ShipmentItem[];
}
/**
 * Safe metadata for a product's digital-good file. The server NEVER exposes the
 * on-disk `storedName` or absolute path — only this display subset (Phase 9 Slice 3).
 */
interface DownloadFileMeta {
    filename: string;
    bytes: number;
    mimeType: string;
    uploadedAt: string;
}
/** Phase 15 — one variant option axis (e.g. Size with values S/M/L). */
interface ProductOptionAxis {
    name: string;
    values: string[];
}
/** Phase 15 — a concrete variant. price/stock/sku/image fall back to the base product. */
interface ProductVariant {
    id: string;
    options: Record<string, string>;
    priceCents?: number;
    compareAtCents?: number | null;
    stock?: number | null;
    sku?: string;
    imageUrl?: string;
    barcode?: string;
    weightGrams?: number | null;
    dimsMm?: {
        l: number;
        w: number;
        h: number;
    } | null;
}
/** P-commerce-2 C1 — shared physical-attribute fields on base product + input. */
interface PhysicalAttrs {
    sku?: string;
    barcode?: string;
    brand?: string;
    weightGrams?: number | null;
    dimsMm?: {
        l: number;
        w: number;
        h: number;
    } | null;
}
/** Owner-facing product record (full catalog, incl. drafts). */
interface Product extends PhysicalAttrs {
    id: string;
    siteId: string;
    slug: string;
    title: string;
    description: string;
    /** Integer minor units (cents). */
    priceCents: number;
    compareAtCents?: number | null;
    quantityBreaks?: QuantityBreak[];
    personalisation?: PersonalisationField[];
    returnableWhenPersonalised?: boolean;
    infoSections?: Array<{
        title: string;
        body: string;
    }>;
    seo?: ContentSeo;
    /** ISO 4217, snapshotted from the store currency at write time. */
    currency: string;
    imageUrl: string;
    productType: ProductType;
    status: ProductStatus;
    /** Category / collection (Phase 16). */
    category?: string;
    /** null = inventory untracked (always purchasable); number = tracked count. */
    stock: number | null;
    /** P-commerce-2 C7 — alert when tracked stock drops to/below this. null = no alert. */
    lowStockThreshold?: number | null;
    /** P-commerce-2 C7 — deny (default) / allow oversell / preorder when out of stock. */
    backorderPolicy?: "deny" | "allow" | "preorder";
    availableOn?: string | null;
    preorderMessage?: string | null;
    ageRestriction?: ProductAgeRestriction | null;
    /** P-commerce-2 C9 — curated "you may also like". Empty falls back to same-category. */
    relatedProductIds?: string[];
    crossSellProductIds?: string[];
    /** P-commerce-2 C9 — position in the "featured" sort; null/absent = unranked. */
    featuredRank?: number | null;
    /** Phase 15 — additional gallery images beyond the primary imageUrl. */
    images: string[];
    /** Phase 15 — variant option axes (max 3); [] = a simple product. */
    optionAxes: ProductOptionAxis[];
    /** Phase 15 — concrete variants; [] = a simple product. */
    variants: ProductVariant[];
    /** Digital-good file metadata (projected; no storedName) — null until uploaded. */
    downloadFile: DownloadFileMeta | null;
    /** P-gift-cards — this product sells a gift card of `priceCents` rather than a good. */
    isGiftCard?: boolean;
    isBookingPackage?: boolean;
    packageSessions?: number | null;
    packageServiceIds?: string[];
    packageExpiresMonths?: number | null;
    /**
     * P-subscription-products — this product sells a RECURRING subscription instead of a
     * one-time good. An additive flag rather than a third `productType`, for the same reason
     * `isGiftCard` is one: the two-member union is consumed exhaustively downstream
     * (including native Swift). Buying it routes to the recurring-billing engine, not to a
     * one-time hosted checkout session.
     */
    isSubscription?: boolean;
    /**
     * P-subscription-products — the merchant's own Stripe recurring Price id on their
     * connected account. A REFERENCE, never an amount: Stripe's Price decides what the buyer
     * is charged each cycle. `priceCents` on a subscription product is a storefront display
     * figure only and is never charged.
     */
    subscriptionPriceId?: string | null;
    /** P-tiered-pricing — the declared billing cycle of `subscriptionPriceId` (display only;
     *  null/absent reads as "month"). */
    subscriptionInterval?: "day" | "week" | "month" | "year" | null;
    /** P-tiered-pricing — a second billing cycle on the same tier; null = one cycle only. */
    subscriptionAltPrice?: SubscriptionAltPrice | null;
    /** P-subscription-tiers — free-trial length in days (null/0 = no trial). */
    subscriptionTrialDays?: number | null;
    /** P-gift-subscriptions — months one gift of this tier buys (null/0 = not giftable). */
    giftDurationMonths?: number | null;
    /** P-subscription-tiers — highlighted "founding member" tier. */
    featured?: boolean;
    createdAt: string;
    updatedAt: string;
}
/**
 * P-tiered-pricing — a second billing cycle on the SAME subscription tier (monthly +
 * annual). `priceId` is a reference to a Stripe Price on the merchant's connected account
 * and `priceCents` is a storefront display figure; `interval` labels the option and is what
 * checkout sends back when the buyer picks it.
 */
interface QuantityBreak {
    minQty: number;
    percentOff: number;
}
type PersonalisationFieldType = "text" | "choice" | "checkbox";
interface PersonalisationField {
    key: string;
    type: PersonalisationFieldType;
    label: string;
    required: boolean;
    maxLength?: number;
    choices?: Array<{
        label: string;
        surchargeCents: number;
    }>;
    surchargeCents?: number;
}
interface OrderLineOption {
    key: string;
    type: PersonalisationFieldType;
    label: string;
    value: string;
    surchargeCents: number;
}
interface SubscriptionAltPrice {
    priceId: string;
    priceCents: number;
    interval: "day" | "week" | "month" | "year";
}
/** Physical-shipment destination, captured at checkout for carts with a physical line. */
interface ShippingAddress {
    name: string;
    line1: string;
    line2?: string;
    city: string;
    region: string;
    postalCode: string;
    /** ISO 3166-1 alpha-2. */
    country: string;
}
/**
 * P-gift-cards — an issued gift card as the OWNER surface sees it. There is no `code`
 * field and there never will be: only `sha256(code)` is stored, so the code exists solely
 * in the email the buyer received. `codeLast4` is what a merchant matches against a card a
 * customer is reading out.
 */
interface GiftCard {
    id: string;
    codeLast4: string;
    initialAmountCents: number;
    balanceCents: number;
    currency: string;
    status: "active" | "redeemed" | "expired" | "revoked";
    purchaseOrderId: string | null;
    recipientEmail: string;
    expiresAt: string | null;
    createdAt: string;
    updatedAt: string;
}
/**
 * P-collections — a merchant's bundle of blog posts, sold once. `postIds` is the LIVE
 * membership: editing it changes what NEW buyers get, never what an existing buyer can read
 * (their purchase snapshotted the list). Curation only — each post keeps its own gate.
 */
interface Collection {
    id: string;
    siteId: string;
    slug: string;
    title: string;
    description: string;
    /** Integer minor units (cents). */
    priceCents: number;
    /** ISO 4217, snapshotted from the store currency at write time. */
    currency: string;
    postIds: string[];
    status: "draft" | "active";
    imageUrl: string;
    createdAt: string;
    updatedAt: string;
}
/** G05 — one rejected row in a catalog CSV import. */
interface ProductImportError {
    /** 1-based source line in the uploaded file (the header is line 1). */
    line: number;
    slug?: string;
    message: string;
}
/**
 * G05 — outcome of a catalog CSV import. Every row is accounted for exactly once:
 * `failed === errors.length`, so a caller must never render "imported" for a rejected row.
 */
interface ProductImportResult {
    total: number;
    created: number;
    updated: number;
    failed: number;
    errors: ProductImportError[];
    truncated?: boolean;
}
interface ExternalCatalogImportResult extends ProductImportResult {
    warnings: string[];
    skipped: number;
    skippedRows: ProductImportError[];
    dryRun: boolean;
}
interface OrderItem {
    productId: string;
    /** Phase 15 — the purchased variant id (absent for a simple product). */
    variantId?: string;
    /** Phase 15 — snapshot of chosen options (absent for a simple product). */
    variantOptions?: Record<string, string>;
    options?: OrderLineOption[];
    title: string;
    unitPriceCents: number;
    qty: number;
    preorder?: boolean;
    expectedShipOn?: string | null;
    minAge?: 18 | 21;
}
interface ProductAgeRestriction {
    minAge: 18 | 21;
}
type BulkProductOp = "setStatus" | "setCategory" | "adjustPrice" | "setCompareAt" | "adjustStock" | "setStock" | "delete";
interface ProductsPage {
    products: Product[];
    total: number;
    limit: number;
    offset: number;
    counts: {
        all: number;
        active: number;
    };
}
interface BulkProductsResult {
    op: BulkProductOp;
    dryRun: boolean;
    matched: number;
    updated: string[];
    skipped: Array<{
        id: string;
        title: string;
        code: string;
        message: string;
    }>;
    changes: Array<{
        id: string;
        title: string;
        before: string | number | null;
        after: string | number | null;
    }>;
}
interface Order {
    id: string;
    giftCardsUndeliveredAt?: string | null;
    siteId: string;
    /** [arcane:450] Human-readable per-site order number; null on pre-feature orders. */
    orderNumber?: string | null;
    giftMessage?: string | null;
    buyerNote?: string | null;
    buyerEmail: string;
    buyerName: string;
    items: OrderItem[];
    /** Server-computed authoritative line sum (pre-shipping). */
    subtotalCents: number;
    /** Flat shipping applied at checkout (0 for digital-only carts). */
    shippingCents: number;
    /** Phase 19 — sales tax (0 when the store sets no tax). */
    taxCents: number;
    /**
     * Commerce round 4 C3 — the tax rate the order was PLACED at, and the matched rule's
     * label. Exposed so the editor can preview an edit's refund using the same rate the
     * server will, rather than guessing from today's settings.
     */
    taxPercent?: number;
    taxLabel?: string | null;
    taxMode?: "manual" | "automatic";
    buyerTaxId?: string | null;
    taxReverseCharge?: boolean;
    presentmentCurrency?: string | null;
    presentmentAmountCents?: number | null;
    /** subtotalCents + shippingCents + taxCents — the authoritative order total. */
    totalCents: number;
    /** P-commerce-2 C4 — running total already refunded; the over-refund guard measures
     *  against it. Absent on legacy rows, which means nothing has been refunded. */
    refundedCents?: number;
    refundKinds?: Array<"gateway" | "store_credit">;
    returnRefunded?: boolean;
    currency: string;
    status: OrderStatus;
    /** Captured only for a cart with a physical item; null for digital-only orders. */
    shippingAddress: ShippingAddress | null;
    /** Merchant-flipped fulfillment state (independent of payment status). */
    fulfillmentStatus: FulfillmentStatus;
    /** Phase 19 — carrier tracking number, set when the order is marked fulfilled. */
    trackingNumber: string | null;
    /** Phase 19 — ISO timestamp the order was marked fulfilled/shipped. */
    shippedAt: string | null;
    /** Phase 19 — ISO timestamp the buyer accepted the store terms at checkout (null if none). */
    termsAcceptedAt: string | null;
    gatewayRef: string | null;
    /** Phase 15 — applied coupon code (normalized uppercase), or null when none was used. */
    couponCode: string | null;
    /** Phase 15 — server-computed discount (minor units) applied before tax/threshold; 0 if none. */
    discountCents: number;
    shippingLabelUrl?: string | null;
    shippingLabel?: OrderShippingLabel | null;
    channel?: "online" | "manual" | "pay_link" | "draft";
    payLinkId?: string | null;
    risk?: OrderRisk | null;
    ageConfirmedAt?: string | null;
    ageConfirmedMin?: number | null;
    fulfilment?: OrderFulfilment | null;
    createdAt: string;
}
interface OrderPage {
    orders: Order[];
    total: number;
}
interface OrderFulfilment {
    kind: "pickup" | "local_delivery";
    locationId: string | null;
    location: {
        name: string;
        line1: string;
        line2: string;
        city: string;
        region: string;
        postalCode: string;
        country: string;
        instructions: string;
        hoursText: string;
    } | null;
    windowStart: string | null;
    windowEnd: string | null;
    windowDate: string | null;
    timeZone: string | null;
    readyAt: string | null;
}
type ShippingProviderId = "stamps" | "shippo" | "easypost" | "shipstation" | "easyship";
interface WishlistDemandRow {
    productId: string;
    title: string;
    slug: string;
    status: "active" | "draft";
    inStock: boolean;
    savedBy: number;
    savedLast30Days: number;
    boughtAfterSaving: number;
}
interface WishlistDemandReport {
    generatedAt: string;
    shoppers: number;
    savedItems: number;
    purchaseMatchLimited: boolean;
    products: WishlistDemandRow[];
}
interface OrderRisk {
    level: "normal" | "elevated" | "highest" | "not_assessed" | "unknown";
    score: number | null;
    earlyFraudWarning: {
        fraudType: string;
        actionable: boolean;
        at: string;
    } | null;
}
interface OrderShippingLabel {
    provider: ShippingProviderId | "fake";
    carrier: string;
    service: string;
    costCents: number;
    currency: string;
    labelRef: string;
    labelUrl: string;
    trackingNumber: string;
    trackingUrl?: string;
    testMode: boolean;
    createdAt: string;
    voidedAt: string | null;
}

interface Tip {
    id: string;
    amountCents: number;
    currency: string;
    email: string | null;
    message: string | null;
    status: "pending" | "paid" | "disputed" | "refunded";
    createdAt: string;
    paidAt: string | null;
}
interface TipsPage {
    tips: Tip[];
    total: number;
    limit: number;
    offset: number;
}
/** Merchant sales summary over paid orders (Phase 19). */
interface SalesSummary {
    currency: string;
    paidOrderCount: number;
    /** Every captured order at its order value. Gross — refunds are NOT deducted. */
    grossRevenueCents: number;
    /** What went back to buyers, by any route (gateway or store credit). */
    refundedCents?: number;
    /** grossRevenueCents − refundedCents: what the merchant actually kept. */
    netRevenueCents?: number;
    /** How many captured orders had a refund against them. */
    refundedOrderCount?: number;
    last30d: {
        orderCount: number;
        revenueCents: number;
        refundedCents?: number;
        netRevenueCents?: number;
    };
    last90d: {
        orderCount: number;
        revenueCents: number;
        refundedCents?: number;
        netRevenueCents?: number;
    };
    topProducts: Array<{
        productId: string;
        title: string;
        qtySold: number;
        revenueCents: number;
        refundedCents?: number;
        netRevenueCents?: number;
    }>;
    byChannel?: Array<{
        channel: "online" | "manual" | "pay_link";
        orderCount: number;
        revenueCents: number;
        refundedCents: number;
        netRevenueCents: number;
    }>;
    byCoupon?: Array<{
        code: string;
        orderCount: number;
        discountCents: number;
        revenueCents: number;
        refundedCents: number;
        netRevenueCents: number;
    }>;
    byTrafficSource?: Array<{
        source: string;
        orderCount: number;
        revenueCents: number;
        refundedCents: number;
        netRevenueCents: number;
    }>;
    /** Phase 15 — abandoned carts that later converted (a paid order matched their email). */
    recoveredCartCount: number;
    /** G12 — the range the time-series covers (ISO `YYYY-MM-DD`, inclusive). */
    range?: {
        from: string;
        to: string;
    };
    /** G12 — per-day revenue/refunds/net across `range`, zero-filled on gap days. */
    series?: SalesSeriesPoint[];
    /** G12 — `series` summed; equals the all-time totals when the range is the default span. */
    rangeTotals?: {
        orderCount: number;
        revenueCents: number;
        refundedCents: number;
        netRevenueCents: number;
    };
    /** G12 — gross revenue per order over the range (0 when the range caught no orders). */
    averageOrderValueCents?: number;
    previous?: {
        revenueCents: number;
        revenueChangePct: number | null;
    };
}
/** G12 — one calendar day of the sales time-series. */
interface SalesSeriesPoint {
    /** ISO `YYYY-MM-DD` (UTC). */
    date: string;
    orderCount: number;
    /** GROSS — refunds not deducted. */
    revenueCents: number;
    refundedCents: number;
    /** `revenueCents − refundedCents`. */
    netRevenueCents: number;
}
/**
 * P-messaging — a broadcast the site has sent to its members.
 * `recipientCount` is the audience SNAPSHOT taken at send time; the fan-out re-resolves it,
 * so a subscription starting or lapsing in between moves the delivered total.
 */
interface Broadcast {
    id: string;
    senderUserId: string;
    body: string;
    /** Subscription products it targeted; `[]` = every entitled member (OR semantics). */
    requiredTierIds: string[];
    sentAt: string;
    recipientCount: number;
    replyCount: number;
    createdAt: string;
}
/** P-messaging — one message in a thread, as either side reads it. */
interface InboxMessage {
    id: string;
    broadcastId: string;
    senderKind: "creator" | "member";
    /** The collaborator who typed it, on creator-side messages — a shared inbox stays attributable. */
    senderUserId: string | null;
    authorName: string | null;
    body: string;
    status: "visible" | "held" | "removed";
    readAt: string | null;
    createdAt: string;
}
/** P-messaging — one member's thread in the shared site inbox. */
interface InboxThread {
    broadcastId: string;
    customerId: string;
    customerName: string;
    customerEmail: string;
    messages: InboxMessage[];
    /** Member replies nobody on the site has read yet. */
    unreadCount: number;
    lastMessageAt: string;
}
/**
 * P-subscriber-analytics — one currency's slice of a site's recurring revenue. Amounts in
 * different currencies never sum, so a store selling in more than one gets one row each.
 */
interface SubscriptionMrrByCurrency {
    currency: string;
    /** Monthly recurring revenue in minor units (each sub's amount normalized to a month). */
    mrrCents: number;
    /** MRR × 12. */
    arrCents: number;
    /** Priced entitling subscriptions counted into this currency. */
    subscriberCount: number;
    /** mrrCents ÷ subscriberCount. */
    arpuCents: number;
    /** ARPU ÷ monthly churn; null when churn can't be measured (no signal / no churn). */
    estimatedLtvCents: number | null;
}
/**
 * P-subscriber-analytics — the site-owner's subscriber revenue + retention dashboard
 * (GET /sites/:siteId/store/subscriptions/analytics). Counts/churn are exact and local;
 * the dollar figures are priced live from the connected Stripe account and reported as an
 * honest partial (`unpricedCount`) — never a fabricated total — when a price can't be read.
 */
interface SubscriptionAnalytics {
    generatedAt: string;
    counts: {
        active: number;
        trialing: number;
        /** active + trialing — everyone with live access now. */
        entitled: number;
        pastDue: number;
        canceled: number;
        total: number;
    };
    newLast30: number;
    canceledLast30: number;
    /** Trailing-30-day churn as a 0..1 fraction; null when there were no subscribers at all. */
    churnRate30d: number | null;
    intervalMix: {
        day: number;
        week: number;
        month: number;
        year: number;
    };
    /** Last 12 calendar months, oldest first. */
    monthly: Array<{
        month: string;
        created: number;
        canceled: number;
    }>;
    revenue: {
        /** A usable connected Stripe account exists (else the dollar figures can't be sourced). */
        connected: boolean;
        pricedCount: number;
        unpricedCount: number;
        byCurrency: SubscriptionMrrByCurrency[];
    };
}
/**
 * Phase 15 — an owner-facing abandoned cart (GET /sites/:siteId/abandoned-carts). Captured
 * when a buyer entered their email at checkout and never converted. Buyer PII — an
 * owner/collaborator read only. `recovered` is true when the buyer later placed a paid
 * order with the same email.
 */
interface AbandonedCart {
    id: string;
    email: string;
    items: Array<{
        title: string;
        qty: number;
        unitPriceCents: number;
        variantLabel?: string;
    }>;
    itemCount: number;
    valueCents: number;
    currency: string;
    createdAt: string;
    recovered: boolean;
    recoveredAt: string | null;
}
interface AbandonedCartsPage {
    carts: AbandonedCart[];
    total: number;
    recovered: number;
    limit: number;
    offset: number;
}
/** Phase 15 — a site's Stripe Connect merchant-account status (editor card). */
interface ConnectStatus {
    connected: boolean;
    chargesEnabled: boolean;
    payoutsEnabled: boolean;
    detailsSubmitted: boolean;
    accountRef: string | null;
    /** True when the account was deauthorized — the editor shows a reconnect state. */
    deauthorized: boolean;
    supportedCountries: string[];
}
interface StoreTaxReadiness {
    connected: boolean;
    status: "active" | "pending" | "unavailable" | null;
    missingFields: string[];
    activeRegistrations: number;
    presetTaxCode: boolean;
}
/** Phase 15 — a recent payout to the merchant's bank. */
interface ConnectPayout {
    id: string;
    amountCents: number;
    currency: string;
    status: string;
    arrivalDate: string;
    createdAt: string;
}
/** Owner order detail — the order plus a digital-line indicator for the dashboard. */
interface OrderDetail extends Order {
    /**
     * Product ids on this order whose product is a digital good — powers the "Delivered
     * by email" indicator. The buyer's signed download links are NEVER returned to the
     * owner (entitlement is the buyer's; links go only to the buyer's receipt email).
     */
    digitalProductIds: string[];
    /**
     * G37 — every shipment recorded against this order (empty when none), oldest first.
     * Optional in the type because legacy callers/mocks predate it; the owner order read
     * always returns it (defaulting to []).
     */
    shipments?: Shipment[];
    shippingLabelsAvailable?: boolean;
    shippingProviderName?: string | null;
    shippingLabelsTestMode?: boolean;
}

type ReviewStatus = "pending" | "approved" | "removed";
/** Owner-facing review record (moderation queue). */
interface Review {
    id: string;
    siteId: string;
    productId: string;
    orderId: string;
    rating: number;
    title: string;
    body: string;
    authorName: string;
    status: ReviewStatus;
    photos?: ReviewPhoto[];
    createdAt: string;
}
interface ReviewPhoto {
    id: string;
    type: string;
    size: number;
    createdAt: string;
}
interface ReviewsPage {
    reviews: Review[];
    total: number;
    limit: number;
    offset: number;
}

type CouponType = "percent" | "fixed";
/** Owner-facing coupon record. */
/** P-commerce-2 C10 — a storefront customer account (owner view). */
interface Customer {
    id: string;
    siteId: string;
    email: string;
    name: string;
    createdAt: string;
    lastLoginAt: string | null;
    /** C10 — customer management. */
    taxExempt?: boolean;
    priceTier?: string | null;
    tags?: string[];
    orderCount?: number;
    spentCents?: number;
}
interface CustomersPage {
    customers: Customer[];
    total: number;
    limit: number;
    offset: number;
}
type SubscriptionInterval = "day" | "week" | "month" | "year";
type MemberSubscriptionStatus = "incomplete" | "incomplete_expired" | "trialing" | "active" | "past_due" | "canceled" | "unpaid" | "paused";
type MemberSubscriptionEventType = "created" | "renewed" | "updated" | "payment_failed" | "canceled" | "expired";
type MemberSubscriptionChangeKind = "plan_changed" | "plan_change_scheduled" | "plan_change_undone" | "card_updated" | "price_unrecognised";
interface MemberSubscriptionChange {
    kind: MemberSubscriptionChangeKind;
    fromProductId: string | null;
    fromProductTitle: string | null;
    toProductId: string | null;
    toProductTitle: string | null;
    fromInterval: SubscriptionInterval | null;
    toInterval: SubscriptionInterval | null;
    direction: "upgrade" | "downgrade" | null;
    effectiveAt: string | null;
}
interface MemberSubscriptionEvent {
    id: string;
    type: MemberSubscriptionEventType;
    status: string;
    detail: string;
    createdAt: string;
    change: MemberSubscriptionChange | null;
}
interface OwnerMemberSubscription {
    id: string;
    status: MemberSubscriptionStatus;
    interval: SubscriptionInterval;
    cancelAtPeriodEnd: boolean;
    currentPeriodStart: string;
    currentPeriodEnd: string;
    canceledAt: string | null;
    createdAt: string;
    productId: string | null;
    productTitle: string | null;
    giftFunded: boolean;
    pendingChange: {
        productId: string;
        productTitle: string | null;
        interval: SubscriptionInterval;
        effectiveAt: string;
    } | null;
    events: MemberSubscriptionEvent[];
}
interface SiteMember extends Omit<OwnerMemberSubscription, "events"> {
    customerId: string;
    email: string | null;
    name: string | null;
}
interface SiteMembersPage {
    members: SiteMember[];
    total: number;
    limit: number;
    offset: number;
}
type StoreCreditLedgerKind = "refund" | "spend" | "restore" | "grant" | "adjust" | "erased" | "loyalty";
interface StoreCreditLedgerEntry {
    id: string;
    deltaCents: number;
    reason: string;
    orderId: string | null;
    kind?: StoreCreditLedgerKind | null;
    actorUserId?: string | null;
    currency?: string | null;
    createdAt: string;
}
interface StoreCreditView {
    balanceCents: number;
    currency?: string | null;
    ledger: StoreCreditLedgerEntry[];
}
type CouponDuration = "once" | "repeating" | "forever";
type ContactTimelineKind = "customer" | "order" | "return" | "review" | "comment" | "form" | "contact" | "subscriber" | "campaign" | "cart" | "back_in_stock" | "tip" | "gift_membership" | "gift_card" | "booking" | "event" | "course" | "invoice" | "invoice_payment" | "quote" | "message" | "donation";
interface ContactTimelineEntry {
    id: string;
    at: string;
    kind: ContactTimelineKind;
    title: string;
    detail: string | null;
    ref: {
        type: "order" | "product" | "post" | "form" | "campaign" | "booking" | "event" | "course" | "invoice" | "quote" | "donation";
        id: string;
    } | null;
}
interface ContactTimelinePage {
    email: string;
    customerId: string | null;
    subscriberStatus: "pending" | "confirmed" | "unsubscribed" | null;
    entries: ContactTimelineEntry[];
    nextCursor: string | null;
    total: number;
    truncated: boolean;
}
interface ContactNote {
    id: string;
    email: string;
    body: string;
    createdAt: string;
    updatedAt: string;
    edited: boolean;
    author: {
        userId: string;
        name: string;
        email: string;
    } | null;
    canEdit: boolean;
}
/** P-commerce-2 C10 — a named B2B price tier (flat % off the catalog for members). */
interface PriceTier {
    id: string;
    siteId: string;
    name: string;
    discountPercent: number;
    createdAt: string;
}
/** P-commerce-2 C8 — how a promotion is triggered. */
type CouponTrigger = "code" | "automatic";
/** P-commerce-2 C8 — richer promotion effect (bogo/tiered); percent/fixed use type/value. */
interface CouponEffect {
    kind: "percent" | "fixed" | "bogo" | "tiered";
    bogo?: {
        buyQty: number;
        getQty: number;
        getDiscountPercent: number;
    };
    tiered?: {
        tiers: Array<{
            minSubtotalCents: number;
            percentOff: number;
        }>;
    };
}
interface CouponsPage {
    coupons: Coupon[];
    total: number;
    limit: number;
    offset: number;
}
interface Coupon {
    id: string;
    siteId: string;
    /** Normalized uppercase; unique per site. */
    code: string;
    type: CouponType;
    /** Whole-percent (1–100) for "percent"; minor units for "fixed". */
    value: number;
    appliesTo: "all" | "products" | "memberships";
    duration?: CouponDuration | null;
    durationMonths?: number | null;
    productIds: string[];
    minSubtotalCents: number;
    maxRedemptions: number | null;
    redemptionCount: number;
    startsAt: string | null;
    expiresAt: string | null;
    active: boolean;
    firstOrderOnly?: boolean;
    maxPerCustomer?: number | null;
    /** P-commerce-2 C8 — trigger + effect ("code"/no-effect on legacy coupons). */
    trigger?: CouponTrigger;
    effect?: CouponEffect;
    createdAt: string;
    updatedAt: string;
}
/**
 * P-retention-offers — a merchant's cancel-flow save discount. Bounds (percentOff 1–90,
 * durationMonths 1–24 or null for forever, cooldownDays 1–3650) are enforced server-side;
 * the editor mirrors them on its inputs so a typo is caught before the round-trip.
 */
interface RetentionOffer {
    id: string;
    siteId: string;
    /** Subscription product ids this applies to; `[]` = every tier. */
    tierIds: string[];
    percentOff: number;
    /** null = forever. */
    durationMonths: number | null;
    headline: string;
    body: string;
    active: boolean;
    /** Days before the same subscription may be offered again. */
    cooldownDays: number;
    createdAt: string;
    updatedAt: string;
}

/** Pro staging-preview link status (Phase 13). */
interface StagingStatus {
    proEligible: boolean;
    active: boolean;
    url: string | null;
    expiresAt: string | null;
}
/** Organizations / teams (Phase 14). */
type OrgRole = "owner" | "admin" | "member";
interface Organization {
    id: string;
    name: string;
    ownerUserId: string;
    createdAt: string;
}
interface OrganizationSummary extends Organization {
    role: OrgRole;
    siteCount: number;
}
interface OrgMemberBase {
    id: string;
    orgId: string;
    invitedEmail: string;
    role: OrgRole;
    createdAt: string;
}
type OrgMember = (OrgMemberBase & {
    status: "active";
    userId: string | null;
}) | (OrgMemberBase & {
    status: "pending";
    hasAccount: boolean;
});
interface OrganizationDetail {
    org: Organization;
    role: OrgRole;
    members: OrgMember[];
    sites: Array<{
        id: string;
        name: string;
        subdomain: string;
        tier: string;
    }>;
}
/** A custom form-builder submission (Phase 16). */
interface FormUploadFile {
    id: string;
    name: string;
    size: number;
    type: string;
    uploadedAt: string;
    deleted?: "expired" | "removed";
}
interface FormSubmission {
    id: string;
    formId: string;
    formName: string;
    fields: Array<{
        label: string;
        value: string;
        files?: FormUploadFile[];
    }>;
    createdAt: string;
}
interface FormSubmissionsPage {
    submissions: FormSubmission[];
    total: number;
    limit: number;
    offset: number;
}
interface ContactMessage {
    id: string;
    name: string;
    email: string;
    message: string;
    createdAt: string;
}
interface ContactMessagesPage {
    messages: ContactMessage[];
    total: number;
    limit: number;
    offset: number;
}
interface FormSubmissionForm {
    formId: string;
    formName: string;
    count: number;
}
/**
 * "locked" is the trial/billing lock (restorable, swept to "deleted" after the grace
 * window); "suspended" is a staff takedown — same stop to serving and editing, but no
 * delete sweep and no billing event can lift it. They are separate states because
 * telling a suspended owner their trial ended, and deleting their site 16 days later,
 * was both false and destructive.
 */
type ProvisionStatus = "reserved" | "provisioning" | "active" | "locked" | "suspended" | "deleting" | "deleted";
type SubscriptionStatus = "none" | "active" | "past_due" | "canceled";
type BillingPeriod = "monthly" | "annual" | "2yr" | "3yr" | "4yr" | "5yr";
/** A billing payment event in the owner's invoice/receipt history (Phase 19). */
interface PaymentRecord {
    id: string;
    userId: string;
    subscriptionId: string | null;
    siteId: string | null;
    amountCents: number;
    currency: string;
    status: "paid" | "failed" | "refunded";
    gatewayRef: string | null;
    /** Gateway-hosted invoice URL when available; no in-house PDFs. */
    hostedInvoiceUrl: string | null;
    description: string | null;
    createdAt: string;
}
interface NewsletterAllowance {
    tier: PlanTier;
    baseLimit: number;
    packQuantity: number;
    limit: number;
    used: number;
    remaining: number;
    resetsAt: string;
    approaching: boolean;
}
interface NewsletterUsage {
    used: number;
    limit: number;
    remaining: number;
    resetsAt: string;
    approaching: boolean;
    packQuantity: number;
}
interface NewsletterPackInfo {
    pack: {
        id: string;
        quantity: number;
        status: "pending" | "active" | "past_due" | "canceled";
        currentPeriodEnd: string | null;
        cancelAtPeriodEnd: boolean;
    } | null;
    monthlyCents: number;
    sends: number;
    maxQuantity: number;
}
/** A connected custom domain (P-domains). */
interface DomainSummary {
    id: string;
    domain: string;
    status: string;
    certExpiresAt?: string | null;
    /** "hosted" means we run the zone, so the record editor is available. */
    zoneMode?: "external" | "hosted";
    canonical?: "apex" | "www" | null;
    role?: "primary" | "redirect" | "parked";
    /**
     * P-deliverability D3 — whether campaigns send as this domain. "pending" still uses
     * the platform identity: sending as a half-verified domain would fail, not degrade.
     */
    sendingStatus?: "off" | "pending" | "verified";
    instructions?: DomainInstructions;
    redirectTarget?: string | null;
    hostedDnsAvailable?: boolean;
    emailForwardingAvailable?: boolean;
    emailForwardingMxHost?: string;
    emailForwardCount?: number;
    edgeIp?: string;
    passkeys?: number;
    lastCheckedAt?: string | null;
    lastCheckError?: string | null;
    nextCheckAt?: string | null;
}
interface DomainInstructions {
    txt: {
        name: string;
        value: string;
    };
    cname: {
        name: string;
        value: string;
    };
    a?: {
        name: string;
        value: string;
    } | null;
    note: string;
}
/** P-deliverability D3 — result of enabling / re-checking a sending domain. */
interface SendingDomainState {
    ok: true;
    status: "off" | "pending" | "verified";
    /** DKIM records the customer must publish. Empty when we host the zone (we wrote them). */
    recordsToAdd: Array<{
        name: string;
        type: "CNAME" | "TXT";
        value: string;
    }>;
    published?: boolean;
    fromAddress?: string;
}
type DnsRecordType = "A" | "AAAA" | "CNAME" | "MX" | "TXT" | "SRV" | "CAA";
interface DnsRecord {
    id: string;
    type: DnsRecordType;
    name: string;
    content: string;
    ttl: number;
    priority: number | null;
    /** Platform-owned (ACME, MX preset, edge records) — read-only in the UI. */
    managed: boolean;
    createdAt: string;
}
interface EmailForward {
    id: string;
    alias: string;
    destination: string;
    verifiedAt: string | null;
    /** False until the destination confirms — nothing is forwarded before that. */
    active: boolean;
    createdAt: string;
    /** P-inbound-mail — delivery health for the forwards panel. */
    deliveryStatus?: "ok" | "failing" | "disabled";
    /** ISO timestamp of the last forwarded message, or null if none yet. */
    lastForwardedAt?: string | null;
    mxStatus?: "ready" | "elsewhere" | "missing" | "cname" | "unknown";
}
interface DomainAvailability {
    domain: string;
    available: boolean;
    priceCents: number | null;
    currency: string;
    premium: boolean;
}
interface DomainRegistration {
    domain: string;
    registeredAt: string;
    expiresAt: string;
    autoRenew: boolean;
    status: "active" | "pending" | "transfer_pending" | "expired";
    contactEmail: string;
}
interface RegisteredDomain {
    id: string;
    domain: string;
    siteId: string | null;
    status: "active" | "pending" | "transfer_pending" | "expired";
    expiresAt: string;
    autoRenew: boolean;
}
type ApiTokenScope = "read" | "write" | "export_personal";
/** A personal access token as listed (never includes the secret). */
interface ApiTokenSummary {
    id: string;
    name: string;
    prefix: string;
    /** Access scopes the token carries. "write" implies "read", so this is either
     *  ["read"] (read-only) or ["read","write"] (full). The server always returns it. */
    scopes: ApiTokenScope[];
    /** ISO expiry timestamp, or null when the token never expires. */
    expiresAt: string | null;
    createdAt: string;
    lastUsedAt: string | null;
    revokedAt: string | null;
}

interface OutgoingSiteTransfer {
    id: string;
    siteId: string;
    toEmail: string;
    createdAt: string;
    expiresAt: string;
}
interface SenderPlanOnTransfer {
    outcome: "stays" | "ends";
    message: string;
}
interface TransferGiftCards {
    count: number;
    message: string;
}
interface TransferKeptCode {
    message: string;
    items: string[];
}
interface TransferOpenOrders {
    unfulfilled: number;
    openReturns: number;
    message: string;
}
interface SiteTransferBlock {
    code: "TRANSFER_RECIPIENT_OVER_LIMIT" | "TRANSFER_NEEDS_PLAN";
    message: string;
    choosePlan?: {
        tiers: Array<"starter" | "basic" | "pro">;
    } | null;
    upgrade: {
        siteId: string;
        siteName: string;
    } | null;
    replace: {
        available: boolean;
        message: string;
        siteId: string;
        siteName: string;
        subdomain: string;
        deletesAt: string;
        copiesFiles: boolean;
        movesPlan: boolean;
    } | null;
}
interface IncomingSiteTransfer {
    id: string;
    siteId: string;
    siteName: string;
    subdomain: string;
    address: string;
    fromName: string;
    fromEmail: string;
    createdAt: string;
    expiresAt: string;
    blocked: SiteTransferBlock | null;
    giftCards?: TransferGiftCards | null;
    customCode?: TransferKeptCode | null;
    openOrders?: TransferOpenOrders | null;
}
interface SiteSummary {
    id: string;
    ownerUserId: string;
    name: string;
    subdomain: string;
    tier: PlanTier;
    templateId: string;
    provisionStatus: ProvisionStatus;
    subscriptionStatus: SubscriptionStatus;
    createdAt: string;
    trialStartedAt: string;
    trialEndsAt: string;
    lockedAt: string | null;
    deletedAt: string | null;
    publishedRevisionId: string | null;
    mediaBytesUsed: number;
    /** Scheduled full-site publish time, or null (Phase 16). */
    scheduledPublishAt?: string | null;
    organizationId?: string | null;
    lockReason?: LockReason | null;
    deletesAt?: string;
}
type LockReason = "trial" | "plan_ended" | "replaced";

/** Phase 10 published (or submitted) plugin version as returned by the catalog APIs. */
/** P-marketplace-2 M1 — public marketplace listing (media/tagline/urls/rating cache). */
interface MarketplaceListing {
    id: string;
    kind: "plugin" | "theme";
    refId: string;
    authorDisplayName: string;
    tagline: string;
    homepageUrl: string | null;
    supportUrl: string | null;
    docsUrl: string | null;
    /** Plugin: an in-zip media path served via the media route; theme: an https URL. */
    iconRef: string | null;
    screenshotRefs: string[];
    changelog: string;
    ratingAvg: number;
    ratingCount: number;
    /** P-marketplace-2 M4 — lifecycle (deprecated/eol) + note. */
    lifecycle?: "active" | "deprecated" | "eol";
    deprecationNote?: string;
    eolAt?: string | null;
    /** P-marketplace-2 M5 — monetization. */
    pricingModel?: "free" | "one_time";
    priceCents?: number;
    priceCurrency?: string;
    /** P-marketplace-2 M7 — discovery/curation. */
    featured?: boolean;
    verified?: boolean;
    collectionTags?: string[];
    createdAt: string;
    updatedAt: string;
}
interface PluginCatalogEntry {
    id: string;
    pluginId: string;
    version: string;
    name: string;
    authorUserId: string;
    status: "draft" | "in_review" | "published" | "rejected" | "suspended";
    contentHash: string;
    platformSignature: string | null;
    manifestJson: string;
    bundleBytes: number;
    createdAt: string;
    updatedAt: string;
    reviewedAt: string | null;
    reviewNote: string | null;
    changelog?: string;
    /** P-marketplace-2 M1 — joined marketplace listing (present on catalog reads). */
    listing?: MarketplaceListing | null;
    hasPreview?: boolean;
}
interface PluginPlaygroundExtension {
    kind: "module" | "widget";
    type: string;
    label: string;
    description: string | null;
    settings: Record<string, unknown>;
    template: unknown;
    hasScript: boolean;
}
interface PluginPlaygroundBuild {
    id: string;
    pluginId: string;
    name: string;
    version: string;
    permissions: string[];
    allowedHosts: string[];
    bytes: number;
    createdAt: string;
    expiresAt: string;
    analysis: PluginBundleAnalysis;
    extensions: PluginPlaygroundExtension[];
}
interface PluginPlaygroundFrame {
    url: string;
    expiresAt: string;
}
interface PluginBundleAnalysis {
    ok: boolean;
    findings: Array<{
        severity: "error" | "warning";
        code: string;
        message: string;
        path?: string;
    }>;
    pluginId: string;
    version: string;
    contentHash: string;
    fileCount: number;
    uncompressedBytes: number;
}
/** A plugin a theme package declares as a dependency ([arcane:451]). */
interface ThemeRequiredPlugin {
    pluginId: string;
    version?: string;
}
type ThemeCategory = "business" | "portfolio" | "blog" | "personal" | "store" | "campaign" | "other";
/** Community theme pack (tokens + optional CSS + optional HTML layout). */
interface ThemeCatalogEntry {
    id?: string;
    slug: string;
    contentHash?: string;
    version: string;
    name: string;
    description: string;
    authorUserId?: string;
    status?: "in_review" | "published" | "rejected" | "suspended";
    tokensJson: string;
    customCss: string;
    systemCss?: string;
    layoutHtml?: string;
    hasCustomLayout?: boolean;
    /**
     * [arcane:451] What a v2 theme package can DO, from the public catalog projection
     * (`themes.controller.ts` `toPublic`). Capability flags only — the bulky templates/
     * menu/starter-content payloads ride the apply, never the catalog. Optional because
     * the author/admin projections (`toAuthor`, review queue) omit them.
     */
    templateNames?: string[];
    hasMenu?: boolean;
    hasStarterContent?: boolean;
    hasAssets?: boolean;
    requiredPlugins?: ThemeRequiredPlugin[];
    freeform?: boolean;
    category?: ThemeCategory;
    createdAt?: string;
    updatedAt: string;
    reviewedAt?: string | null;
    reviewNote?: string | null;
    /** P-marketplace-2 M1 — joined marketplace listing (present on catalog reads). */
    listing?: MarketplaceListing | null;
}
/**
 * G19 — an author's own theme submission, projected with review status + note so a
 * developer can finally see whether it was approved/rejected and *why*. `reviewNote` is
 * the real note the admin reviewer typed on reject; it is null when none was given.
 */
interface MyThemeSubmission {
    slug: string;
    version: string;
    name: string;
    description: string;
    status: "draft" | "in_review" | "published" | "rejected" | "suspended";
    reviewNote: string | null;
    reviewedAt: string | null;
    hasCustomLayout: boolean;
    createdAt: string;
    updatedAt: string;
}
/** P-marketplace-2 M2 — a public listing review (never exposes the reviewer's user id). */
interface PublicMarketplaceReview {
    id: string;
    kind: "plugin" | "theme";
    refId: string;
    reviewerName: string;
    rating: number;
    title: string;
    body: string;
    status: "published" | "held" | "removed";
    /** G66 — the listing owner's public reply (null/absent when they haven't replied). */
    developerReply?: string | null;
    /** G66 — display-name snapshot of the developer who replied. */
    developerReplyName?: string | null;
    /** G66 — ISO timestamp the reply was last set/updated. */
    developerReplyAt?: string | null;
    createdAt: string;
    updatedAt: string;
}
/** P-marketplace-2 M6 — an author's per-listing analytics row. */
interface MarketplaceAuthorAnalytics {
    refId: string;
    installs: number;
    updates: number;
    uninstalls: number;
    activeInstalls: number;
    /** Install counts keyed by YYYY-MM-DD. */
    trend: Record<string, number>;
    ratingAvg: number;
    ratingCount: number;
    sales: number;
    grossRevenueCents: number;
    netRevenueCents: number;
    currency: string;
    /** [S89] The listing's current price, so an author-facing pricing form can seed its
     * input from what's actually live instead of always showing blank. */
    pricingModel?: "free" | "one_time";
    priceCents?: number;
}

/** Admin release gate for ecommerce (default off until staff open it). */
type CommerceAvailabilityMode = "off" | "allowlist" | "on";
/** The non-critical platform-notification categories an account may reroute or mute (G71). */
type MutableNotificationCategory = "commerce" | "activity" | "status";
type OptInNotificationCategory = "product";
/** The account's notification routing plus the fixed policy the UI renders (G71). */
interface NotificationPreferencesView {
    /** The account login email — the default destination for every platform notice. */
    loginEmail: string;
    /** Where routable notices go instead of the login email; null = login email. */
    alternateRecipient: string | null;
    pendingAlternateRecipient?: string | null;
    /** Categories the account has muted. */
    mutedCategories: MutableNotificationCategory[];
    /** Which categories a client is allowed to mute / reroute. */
    mutableCategories: MutableNotificationCategory[];
    optedInCategories: OptInNotificationCategory[];
    optInCategories: OptInNotificationCategory[];
    /** Categories that always go to the login email, regardless of the settings above. */
    alwaysToLoginEmail: readonly ["security"];
}
interface SiteCommerceAvailability {
    available: boolean;
    blocked?: boolean;
    mode: CommerceAvailabilityMode;
}

declare const TICKET_STATUSES: readonly ["open", "pending", "closed", "in_development", "developed"];
type TicketStatus = (typeof TICKET_STATUSES)[number];
/** [arcane:463] What a ticket IS — decided by the server at creation, never by a client. */
type TicketKind = "ticket" | "feature_request";
interface Ticket {
    id: string;
    userId: string;
    siteId: string | null;
    subject: string;
    status: TicketStatus;
    /** "priority" for Pro customers — the staff queue serves these first (P-truthing). */
    priority?: "standard" | "priority";
    /**
     * [arcane:463] Optional like `priority` above, so a client stays correct against a
     * server that predates the field. Absent reads as an ordinary ticket, which is the
     * safe default — it hides the development-status controls rather than offering ones
     * the server would refuse.
     */
    kind?: TicketKind;
    /** Staff member the ticket is assigned to; null = unassigned. */
    assignedAgentUserId: string | null;
    createdAt: string;
    updatedAt: string;
}
interface TicketMessage {
    id: string;
    ticketId: string;
    authorUserId: string;
    authorRole: "customer" | "admin";
    body: string;
    attachmentUrl: string | null;
    attachmentFilename: string | null;
    createdAt: string;
    /** Present on the ADMIN thread read (arcane 448): the author's display name. */
    authorName?: string | null;
}
interface TicketThread {
    ticket: Ticket;
    messages: TicketMessage[];
}
/**
 * G60 — a single entry in a SITE OWNER's own audit log (distinct from the staff
 * `AuditEntry`, which has no `siteId`). Only the enumerated tenant actions are recorded;
 * `SITE_AUDIT_ACTIONS` is the closed set the UI must be honest about.
 */
interface SiteAuditEntry {
    id: string;
    siteId: string;
    actorUserId: string;
    actorEmail: string;
    action: string;
    targetType: string;
    targetId: string;
    meta: Record<string, unknown>;
    createdAt: string;
}
/** GA-style site analytics summary from GET /sites/:id/analytics. */
interface SiteAnalytics {
    range: {
        from: string;
        to: string;
    };
    /**
     * G44 — the active per-page scope. `null` for the site-wide report; a page path when the
     * response is a single page's drill-down. In page mode the session-derived surfaces
     * (metrics.bounceRatePct/avgVisitDurationSec/…, topEntryPages, topSources, topSearches,
     * events) are empty by construction — the rollup shape does not retain those per page —
     * while the trend and every audience/acquisition breakdown are that page's own.
     */
    path: string | null;
    retentionDays: number | null;
    tier: PlanTier;
    siteName?: string;
    subdomain?: string;
    totals: {
        views: number;
        visitors: number;
        visits: number;
    };
    metrics: {
        pagesPerVisitor: number;
        avgViewsPerDay: number;
        activeDays: number;
        peakDay: {
            date: string;
            views: number;
            visitors: number;
        } | null;
        /**
         * P-analytics-2 session metrics. All null when the range has no visits — an
         * unknown bounce rate must not render as a flawless 0%.
         */
        visits: number;
        bounceRatePct: number | null;
        avgVisitDurationSec: number | null;
        viewsPerVisit: number | null;
        avgEngagedSec: number | null;
        /** Mean scroll depth, sampled once per page load at first disengagement. */
        avgScrollPct: number | null;
    };
    previous: {
        views: number;
        visitors: number;
        viewsChangePct: number | null;
        visitorsChangePct: number | null;
    };
    byDay: Array<{
        date: string;
        views: number;
        visitors: number;
    }>;
    topPaths: Array<{
        path: string;
        views: number;
        visitors: number;
        sharePct: number;
    }>;
    topReferrers: Array<{
        host: string;
        count: number;
        sharePct: number;
    }>;
    topCountries: Array<{
        code: string;
        count: number;
        sharePct: number;
    }>;
    topCities: Array<{
        city: string;
        region?: string;
        country: string;
        count: number;
        sharePct: number;
    }>;
    devices: Record<string, number>;
    deviceBreakdown: Array<{
        device: string;
        count: number;
        sharePct: number;
    }>;
    browsers: Record<string, number>;
    browserBreakdown: Array<{
        browser: string;
        count: number;
        sharePct: number;
    }>;
    operatingSystems: Record<string, number>;
    osBreakdown: Array<{
        os: string;
        count: number;
        sharePct: number;
    }>;
    events: Record<string, number>;
    eventBreakdown: Array<{
        kind: string;
        count: number;
    }>;
    countries: Record<string, number>;
    cities: Record<string, number>;
    topEntryPages: Array<{
        path: string;
        visits: number;
    }>;
    topSources: Array<{
        source: string;
        count: number;
    }>;
    topMediums: Array<{
        medium: string;
        count: number;
    }>;
    topCampaigns: Array<{
        campaign: string;
        count: number;
    }>;
    topSearches: Array<{
        term: string;
        count: number;
    }>;
    topSearchesNoResults: Array<{
        term: string;
        count: number;
    }>;
}
/** Commerce round 4 C2 — one internal edit to a placed order. Staff/owner surfaces only. */
interface OrderEdit {
    id: string;
    orderId: string;
    actorEmail: string;
    kind: "reduce" | "remove" | "swap";
    before: Array<{
        title: string;
        qty: number;
        unitPriceCents: number;
    }>;
    after: Array<{
        title: string;
        qty: number;
        unitPriceCents: number;
    }>;
    totalBeforeCents: number;
    totalAfterCents: number;
    refundedCents: number;
    restocked: boolean;
    note: string | null;
    createdAt: string;
}
/** P-commerce-2 C4 — one refund event against an order (gateway reversal or store credit). */
interface Refund {
    id: string;
    orderId: string;
    amountCents: number;
    reason: string;
    kind: "gateway" | "store_credit";
    gatewayRefundRef?: string | null;
    createdAt: string;
}
/** Commerce round 4 — a buyer's return request. */
interface ReturnRequest {
    id: string;
    orderId: string;
    buyerEmail: string;
    lines: Array<{
        productId: string;
        variantId?: string | null;
        title: string;
        qty: number;
        reason: string;
        unitPriceCents?: number;
    }>;
    status: "requested" | "approved" | "rejected" | "received" | "closed";
    staffNote: string | null;
    refundId: string | null;
    restocked: boolean;
    createdAt: string;
    decidedAt: string | null;
    receivedAt: string | null;
}
/** P-analytics-2 — visitors active right now, from GET /sites/:id/analytics/realtime. */
interface RealtimeAnalytics {
    activeVisitors: number;
    windowMinutes: number;
}
type StoreFunnelStep = "session" | "product_view" | "add_to_cart" | "checkout_started" | "paid";
interface StoreFunnel {
    range: {
        from: string;
        to: string;
    };
    retentionDays: number | null;
    source: string | null;
    sources: Array<{
        source: string;
        sessions: number;
    }>;
    steps: Array<{
        step: StoreFunnelStep;
        count: number;
        pctOfPrevious: number | null;
        pctOfSessions: number | null;
    }>;
    paidUnlinked: number;
    conversionPct: number | null;
}

interface NewsletterSubscribersView {
    counts: {
        confirmed: number;
        pending: number;
        total: number;
    };
    matching?: number;
    offset?: number;
    subscribers: Array<{
        id: string;
        email: string;
        status: "pending" | "confirmed" | "unsubscribed";
        source: string;
        createdAt: string;
        confirmedAt: string | null;
        tags?: string[];
    }>;
}
interface NewsletterCampaign {
    id: string;
    siteId: string;
    subject: string;
    body: string;
    status: "draft" | "scheduled" | "sending" | "sent" | "failed";
    /** G78 — a SubscriberList id this campaign is scoped to, or null/absent to broadcast
     *  to every confirmed subscriber site-wide (the default). */
    listId?: string | null;
    recipientCount: number;
    sentCount: number;
    createdAt: string;
    sentAt: string | null;
    /** Phase 20 — the persisted future send time when status is "scheduled", else null. */
    scheduledAt?: string | null;
    openCount?: number;
    clickCount?: number;
    uniqueOpenCount?: number;
    uniqueClickCount?: number;
    preheader?: string | null;
    layout?: CampaignLayout | null;
    segmentId?: string | null;
    subjectB?: string | null;
    abTest?: CampaignAbTest | null;
    sendPhase?: CampaignSendPhase | null;
    abStartedAt?: string | null;
    abDecideAt?: string | null;
    abWinner?: "a" | "b" | null;
}
type CampaignLayout = "classic" | "banner" | "centered" | "letter";
type CampaignSendPhase = "main" | "testing" | "waiting" | "winner_queued" | "sending_winner" | "done";
interface CampaignAbTest {
    samplePercent: number;
    waitHours: number;
    metric: "clicks" | "opens";
}
interface CampaignStarter {
    id: string;
    name: string;
    description: string;
    subject: string;
    preheader: string;
    body: string;
    layout: CampaignLayout;
}
interface CampaignTemplate {
    id: string;
    siteId: string;
    name: string;
    subject: string;
    preheader: string | null;
    body: string;
    layout: CampaignLayout;
    createdAt: string;
    updatedAt: string;
}
interface SubscriberSegmentRules {
    status?: "pending" | "confirmed" | "unsubscribed";
    listId?: string;
    tagsAny?: string[];
    tagsAll?: string[];
    source?: string;
    joinedAfter?: string;
    engagement?: {
        kind: "active" | "inactive";
        days: number;
    };
    memberTier?: SegmentMemberTierRule;
}
type MemberTierStatus = "active" | "trialing" | "past_due";
interface SegmentMemberTierRule {
    productIds: string[];
    statuses: MemberTierStatus[];
}
interface SubscriberSegment {
    id: string;
    siteId: string;
    name: string;
    rules: SubscriberSegmentRules;
    createdAt: string;
    updatedAt: string;
}
interface CampaignAbResults {
    subjectA: string;
    subjectB: string;
    samplePercent: number;
    waitHours: number;
    metric: "clicks" | "opens";
    phase: CampaignSendPhase | null;
    decideAt: string | null;
    winner: "a" | "b" | null;
    variants: Array<{
        variant: "a" | "b";
        subject: string;
        recipients: number;
        uniqueOpenCount: number;
        uniqueClickCount: number;
        openRate: number;
        clickRate: number;
    }>;
}
/** P-marketing M1 — campaign engagement analytics. */
interface CampaignAnalytics {
    campaignId: string;
    status: string;
    ab?: CampaignAbResults | null;
    recipientCount: number;
    sentCount: number;
    openCount: number;
    clickCount: number;
    uniqueOpenCount: number;
    uniqueClickCount: number;
    openRate: number;
    clickRate: number;
    /** G10 — targeted addresses the provider never received (suppressed or failed). */
    notSentCount: number;
    /**
     * G10 — honest per-campaign delivery outcomes. `attempted` is the ceiling the system
     * can claim (accepted by the provider, NOT confirmed delivered). `failed` and the
     * split counts are null when the campaign is larger than the server's feedback-scan
     * cap (`complete === false`).
     */
    outcomes: {
        attempted: number;
        suppressedBeforeSending: number | null;
        bouncedSinceSending: number | null;
        complainedSinceSending: number | null;
        failed: number | null;
        complete: boolean;
        scanned: number;
    };
    sample: Array<{
        email: string;
        openedAt: string | null;
        firstClickAt: string | null;
        clickCount: number;
        /** Null means no feedback for this address — not proof it was delivered. */
        outcome: {
            state: "suppressed" | "bounced" | "complained" | "suppressed-since";
            reason: string | null;
        } | null;
    }>;
}
/** P-marketing M3 — marketing automation. */
interface AutomationSendStep {
    id: string;
    kind: "send";
    delayMinutes: number;
    subject: string;
    body: string;
}
type AutomationConditionTest = {
    kind: "opened_previous";
} | {
    kind: "clicked_previous";
} | {
    kind: "has_tag";
    tag: string;
} | {
    kind: "in_list";
    listId: string;
} | {
    kind: "purchased_since_enrolment";
    productId?: string;
};
type AutomationStep = AutomationSendStep | {
    id: string;
    kind: "wait";
    minutes: number;
} | {
    id: string;
    kind: "condition";
    test: AutomationConditionTest;
    yes: string;
    no: string;
} | {
    id: string;
    kind: "tag";
    action: "add" | "remove";
    tag: string;
} | {
    id: string;
    kind: "exit";
};
type AutomationStepKind = AutomationStep["kind"];
type AutomationTriggerKind = "subscriber_confirmed" | "list_added" | "form_submitted" | "manual" | "purchase" | "inactive";
interface AutomationTrigger {
    kind: AutomationTriggerKind;
    listId?: string;
    formId?: string;
    productId?: string;
    inactiveDays?: number;
}
interface Automation {
    id: string;
    siteId: string;
    name: string;
    status: "draft" | "active" | "paused";
    trigger: AutomationTrigger;
    steps: AutomationStep[];
    hasBranching: boolean;
    createdAt: string;
    updatedAt: string;
}
/** G42 — enrollment + per-step open/click stats for one automation. */
interface AutomationStats {
    automationId: string;
    name: string;
    status: "draft" | "active" | "paused";
    hasBranching: boolean;
    enrollments: {
        total: number;
        active: number;
        completed: number;
        cancelled: number;
    };
    steps: Array<{
        index: number;
        stepId: string;
        kind: AutomationStepKind;
        subject: string;
        delayMinutes: number;
        sent: number;
        opens: number;
        clicks: number;
        openRate: number;
        clickRate: number;
        reached: number;
        yes?: number;
        no?: number;
    }>;
    enrollees: Array<{
        email: string;
        status: "active" | "completed" | "cancelled";
        currentStepIndex: number;
        enrolledAt: string;
        completedAt: string | null;
    }>;
}
/**
 * Honest subscriber-import outcome: every row read is exactly one of added/skipped/
 * failed, `failed === errors.length`, and each rejection names its line and reason.
 * `invalid` is the legacy alias of `failed`.
 */
interface SubscriberImportResult {
    total: number;
    added: number;
    skipped: number;
    failed: number;
    invalid: number;
    errors: Array<{
        line: number;
        email?: string;
        message: string;
    }>;
    warnings: string[];
    source: "luodastudio" | "mailchimp" | "beehiiv" | "ghost";
    /** Header cells, populated when the email column couldn't be detected. */
    columns: string[];
}
interface WebhookEndpoint {
    id: string;
    url: string;
    events: string[];
    active: boolean;
    createdAt: string;
    createdBy?: string | null;
}
interface WebhookDelivery {
    id: string;
    endpointId: string;
    event: string;
    status: "pending" | "success" | "failed";
    attempts: number;
    responseStatus: number | null;
    error: string | null;
    createdAt: string;
    deliveredAt: string | null;
}
interface GrowthSummary {
    range: {
        from: string;
        to: string;
    };
    goals: Array<{
        name: string;
        count: number;
    }>;
    experiments: Array<{
        id: string;
        variants: Array<{
            variant: string;
            exposures: number;
            conversions: number;
            rate: number;
        }>;
    }>;
}
interface CloneCopyOptions {
    media?: boolean;
    reusableBlocks?: boolean;
    blog?: boolean;
    products?: boolean;
    subscribers?: boolean;
    redirects?: boolean;
}
interface PortabilityPersonalCounts {
    subscribers: number;
    customers: number;
    orders: number;
    coupons: number;
    comments: number;
    bookings: number;
    formSubmissions: number;
}
interface PortabilityPersonalImport extends PortabilityPersonalCounts {
    skipped: string[];
}
interface CloneLeftOutItem {
    name: string;
    reason: "not_purchased" | "no_longer_available";
}
interface ClonePreflight {
    counts: {
        media: number;
        reusableBlocks: number;
        posts: number;
        products: number;
        subscribers: number;
        redirects: number;
    };
    mediaBytes: number;
    downloadBytes: number;
    quotaBytes: number;
    defaults: Required<CloneCopyOptions>;
    canCreateSite: boolean;
    siteAllowanceMessage: string | null;
    leftOut?: {
        plugins: CloneLeftOutItem[];
        theme: CloneLeftOutItem | null;
    };
    gates?: {
        pages: number;
        posts: number;
        paidPages: number;
        paidPosts: number;
        lessonPages: number;
    };
}

export type { AbandonedCart, AbandonedCartsPage, ApiTokenSummary, AppInstallResult, Automation, AutomationStats, BillingPeriod, BlogAuthor, BlogPost, BlogPostRevision, BlogPostRevisionSummary, BlogSection, Booking, BookingAvailabilityPreview, BookingClass, BookingListPage, BookingPackage, BookingPayments, BookingService, BookingSettings, BookingStaff, BookingTimeOff, BookingWaitlistEntry, Broadcast, BulkPostsResult, BulkProductsResult, CampaignAnalytics, CampaignStarter, CampaignTemplate, ClonePreflight, CmsCollection, CmsCollectionList, CmsItem, CmsItemPage, CmsPreviewData, CmsSaveResult, Collection, CommerceUnits, ConnectPayout, ConnectStatus, ContactMessagesPage, ContactNote, ContactTimelinePage, Coupon, CouponsPage, CourseDetail, CourseList, CourseSettings, CourseStudent, Customer, CustomersPage, DnsRecord, DomainAvailability, DomainInstructions, DomainRegistration, DomainSummary, DonationCampaign, DonationDetail, DonationListPage, DonationSettings, DonationsOverview, DownloadFileMeta, EmailForward, EventCancelPreview, EventCheckInResult, EventDetail, EventDoor, EventDoorTicket, EventOrder, EventPayments, EventSettings, EventView, ExternalCatalogImportResult, FormSubmission, FormSubmissionForm, FormSubmissionsPage, FulfillmentStatus, GiftCard, GrowthSummary, InboxMessage, InboxThread, IncomingSiteTransfer, Invoice, InvoiceSchedule, InvoiceSchedulesPage, InvoiceSettings, InvoicesPage, InvoicingOverview, LoyaltyCustomer, LoyaltyReport, LoyaltySettings, LoyaltySummary, ManagedComment, ManagedCommentsPage, MarketplaceAuthorAnalytics, MarketplaceListing, MyThemeSubmission, NewsletterAllowance, NewsletterCampaign, NewsletterPackInfo, NewsletterSubscribersView, NewsletterUsage, NotificationPreferencesView, Order, OrderDetail, OrderEdit, OrderPage, OrderStatus, OrgMember, OrganizationDetail, OrganizationSummary, OutgoingSiteTransfer, OwnerMemberSubscription, PayLink, PaymentRecord, PlanTier, PluginBundleAnalysis, PluginCatalogEntry, PluginPlaygroundBuild, PluginPlaygroundFrame, Poll, PortabilityPersonalCounts, PortabilityPersonalImport, PriceTier, Product, ProductImportResult, ProductsPage, PublicMarketplaceReview, Quote, QuotesPage, RealtimeAnalytics, RecurringDonation, RecurringDonationsPage, Refund, RegisteredDomain, RetentionOffer, ReturnRequest, Review, ReviewsPage, SalesSummary, SenderPlanOnTransfer, SendingDomainState, SeoHealthOverview, Shipment, SiteAnalytics, SiteAppEntry, SiteAuditEntry, SiteCommerceAvailability, SiteMembersPage, SiteSummary, StagingStatus, StoreCreditView, StoreFunnel, StoreTaxReadiness, SubscriberImportResult, SubscriberSegment, SubscriptionAnalytics, SubscriptionStatus, ThemeCatalogEntry, ThemeRequiredPlugin, Ticket, TicketThread, Tip, TipsPage, TransferGiftCards, WebhookDelivery, WebhookEndpoint, WishlistDemandReport };
