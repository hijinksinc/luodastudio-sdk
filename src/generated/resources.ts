import type {
  MediaItem,
  Redirect,
} from "../types.js";
import type {
  AppStoreLookupBody,
  AppsInstallBody,
  AutomationCreateBody,
  AutomationEnrollBody,
  AutomationUpdateBody,
  BlogBulkBody,
  BlogCreateAuthorBody,
  BlogCreateBody,
  BlogCreatePollBody,
  BlogCreateSectionBody,
  BlogModerateCommentBody,
  BlogSetPostAccessBody,
  BlogUpdateAuthorBody,
  BlogUpdateBody,
  BlogUpdatePollBody,
  BlogUpdateSectionBody,
  BookingsCreateServiceBody,
  BookingsCreateStaffBody,
  BookingsCreateTimeOffBody,
  BookingsSetAttendanceBody,
  BookingsUpdateServiceBody,
  BookingsUpdateSettingsBody,
  BookingsUpdateStaffBody,
  CmsCreateCollectionBody,
  CmsCreateItemBody,
  CmsUpdateCollectionBody,
  CmsUpdateItemBody,
  CommerceAddOrderNoteBody,
  CommerceBulkEditBody,
  CommerceCreateBody,
  CommerceCreateCollectionBody,
  CommerceCreateCouponBody,
  CommerceCreatePriceTierBody,
  CommerceCreateProductBody,
  CommerceCreateProductWithDownloadBody,
  CommerceCreateShipmentBody,
  CommerceDecideReturnBody,
  CommerceImportExternalCatalogBody,
  CommerceImportProductsBody,
  CommerceModerateReviewBody,
  CommerceReceiveReturnBody,
  CommerceSetFulfillmentBody,
  CommerceSetGiftMessageBody,
  CommerceSetOrderStatusBody,
  CommerceUpdateBody,
  CommerceUpdateCollectionBody,
  CommerceUpdateCouponBody,
  CommerceUpdateCustomerBody,
  CommerceUpdateProductBody,
  CommerceUpdateProductWithDownloadBody,
  CommerceUploadProductDownloadBody,
  ContactsAddNoteBody,
  ContactsUpdateNoteBody,
  CoursesAddLessonBody,
  CoursesAddModuleBody,
  CoursesCreateBody,
  CoursesGrantBody,
  CoursesReorderBody,
  CoursesUpdateBody,
  CoursesUpdateLessonBody,
  CoursesUpdateModuleBody,
  CoursesUpdateSettingsBody,
  DomainsAddBody,
  DomainsAddRecordBody,
  DomainsRemoveRecordBody,
  DomainsUpdateRecordBody,
  DonationsCreateCampaignBody,
  DonationsUpdateCampaignBody,
  DonationsUpdateSettingsBody,
  EventsCheckInBody,
  EventsCreateBody,
  EventsCreateTypeBody,
  EventsRenameTicketBody,
  EventsUpdateBody,
  EventsUpdateSettingsBody,
  EventsUpdateTypeBody,
  GlobalBlocksCreateBody,
  GlobalBlocksUpdateBody,
  InvoicingCreateInvoiceBody,
  InvoicingCreatePayLinkBody,
  InvoicingCreateQuoteBody,
  InvoicingCreateScheduleBody,
  InvoicingRecordPaymentBody,
  InvoicingUpdateInvoiceBody,
  InvoicingUpdatePayLinkBody,
  InvoicingUpdateQuoteBody,
  InvoicingUpdateScheduleBody,
  InvoicingUpdateSettingsBody,
  InvoicingVoidInvoiceBody,
  MarketplacePricePluginBody,
  MarketplacePriceThemeBody,
  MarketplaceReplyBody,
  MarketplaceReportBody,
  MarketplaceReviewPluginBody,
  MarketplaceReviewThemeBody,
  MediaCropBody,
  MediaRemoveManyBody,
  MediaReplaceBody,
  MediaUpdateMetaBody,
  MediaUploadBody,
  MediaUploadFontBody,
  MessagingAudienceBody,
  MessagingModerateBody,
  MessagingReplyBody,
  MessagingSendBody,
  NewsletterCreateCampaignBody,
  NewsletterCreateListBody,
  NewsletterCreateSegmentBody,
  NewsletterCreateTemplateBody,
  NewsletterImportSubscribersBody,
  NewsletterImportSubscribersFileBody,
  NewsletterPreviewCampaignBody,
  NewsletterRenameListBody,
  NewsletterScheduleCampaignBody,
  NewsletterSetSubscriberListsBody,
  NewsletterSetSubscriberTagsBody,
  NewsletterTestSendCampaignBody,
  NewsletterUpdateCampaignBody,
  NewsletterUpdateSegmentBody,
  PluginsAnalyzeBody,
  PluginsFrameBody,
  PluginsInstallBody,
  PluginsPreviewBody,
  PluginsSubmitBody,
  PluginsUpdateListingBody,
  PluginsUpdatePluginBody,
  PluginsUploadBody,
  PortabilityApplyBody,
  PortabilityCrawlApplyBody,
  PortabilityCrawlDryRunBody,
  PortabilityDryRunBody,
  SitesApplyTemplateBody,
  SitesCloneBody,
  SitesCreateBody,
  SitesPublishSiteBody,
  SitesRollbackBody,
  SitesSaveDraftBody,
  SitesSchedulePublishBody,
  SitesSetAccessBody,
  SitesSetCaptchaSecretBody,
  SitesSetMaintenanceBody,
  SitesSetPageAccessBody,
  SitesUpdateSettingsBody,
  SitesUpsertRedirectBody,
  SupportAddMessageBody,
  SupportCreateTicketBody,
  SupportSubmitFeatureRequestBody,
  SupportUploadScreenshotBody,
  ThemesApplyBody,
  ThemesExtractFromUrlBody,
  ThemesSubmitBody,
  ThemesSubmitPackageBody,
  ThemesUpdateListingBody,
  ThemesUploadCustomBody,
  WebhooksCreateBody,
  WebhooksUpdateBody,
} from "./bodies.js";
import type {
  AbandonedCart,
  AbandonedCartsPage,
  ApiTokenSummary,
  AppInstallResult,
  Automation,
  AutomationStats,
  BillingPeriod,
  BlogAuthor,
  BlogPost,
  BlogPostRevision,
  BlogPostRevisionSummary,
  BlogSection,
  Booking,
  BookingAvailabilityPreview,
  BookingClass,
  BookingListPage,
  BookingPackage,
  BookingPayments,
  BookingService,
  BookingSettings,
  BookingStaff,
  BookingTimeOff,
  BookingWaitlistEntry,
  Broadcast,
  BulkPostsResult,
  BulkProductsResult,
  CampaignAnalytics,
  CampaignStarter,
  CampaignTemplate,
  ClonePreflight,
  CmsCollection,
  CmsCollectionList,
  CmsItem,
  CmsItemPage,
  CmsPreviewData,
  CmsSaveResult,
  Collection,
  ConnectPayout,
  ConnectStatus,
  ContactMessagesPage,
  ContactNote,
  ContactTimelinePage,
  Coupon,
  CouponsPage,
  CourseDetail,
  CourseList,
  CourseSettings,
  CourseStudent,
  Customer,
  CustomersPage,
  DnsRecord,
  DomainAvailability,
  DomainInstructions,
  DomainRegistration,
  DomainSummary,
  DonationCampaign,
  DonationDetail,
  DonationListPage,
  DonationSettings,
  DonationsOverview,
  DownloadFileMeta,
  EmailForward,
  EventCancelPreview,
  EventCheckInResult,
  EventDetail,
  EventDoor,
  EventDoorTicket,
  EventOrder,
  EventPayments,
  EventSettings,
  EventView,
  ExternalCatalogImportResult,
  FormSubmission,
  FormSubmissionForm,
  FormSubmissionsPage,
  FulfillmentStatus,
  GiftCard,
  GrowthSummary,
  InboxMessage,
  InboxThread,
  IncomingSiteTransfer,
  Invoice,
  InvoiceSchedule,
  InvoiceSchedulesPage,
  InvoiceSettings,
  InvoicesPage,
  InvoicingOverview,
  LoyaltyCustomer,
  LoyaltyReport,
  LoyaltySettings,
  LoyaltySummary,
  ManagedComment,
  ManagedCommentsPage,
  MarketplaceAuthorAnalytics,
  MarketplaceListing,
  MyThemeSubmission,
  NewsletterAllowance,
  NewsletterCampaign,
  NewsletterPackInfo,
  NewsletterSubscribersView,
  NewsletterUsage,
  NotificationPreferencesView,
  Order,
  OrderDetail,
  OrderEdit,
  OrderPage,
  OrderStatus,
  OrgMember,
  OrganizationDetail,
  OrganizationSummary,
  OutgoingSiteTransfer,
  OwnerMemberSubscription,
  PayLink,
  PaymentRecord,
  PlanTier,
  PluginBundleAnalysis,
  PluginCatalogEntry,
  PluginPlaygroundBuild,
  PluginPlaygroundFrame,
  Poll,
  PortabilityPersonalCounts,
  PortabilityPersonalImport,
  PriceTier,
  Product,
  ProductImportResult,
  ProductsPage,
  PublicMarketplaceReview,
  Quote,
  QuotesPage,
  RealtimeAnalytics,
  RecurringDonation,
  RecurringDonationsPage,
  Refund,
  RegisteredDomain,
  RetentionOffer,
  ReturnRequest,
  Review,
  ReviewsPage,
  SalesSummary,
  SenderPlanOnTransfer,
  SendingDomainState,
  SeoHealthOverview,
  Shipment,
  SiteAnalytics,
  SiteAppEntry,
  SiteAuditEntry,
  SiteCommerceAvailability,
  SiteMembersPage,
  SiteSummary,
  StagingStatus,
  StoreCreditView,
  StoreFunnel,
  StoreTaxReadiness,
  SubscriberImportResult,
  SubscriberSegment,
  SubscriptionAnalytics,
  SubscriptionStatus,
  ThemeCatalogEntry,
  ThemeRequiredPlugin,
  Ticket,
  TicketThread,
  Tip,
  TipsPage,
  TransferGiftCards,
  WebhookDelivery,
  WebhookEndpoint,
  WishlistDemandReport,
} from "./api-types.js";
import type {
  CommerceUnits,
} from "./api-types.js";
import { paginate, type PageOptions } from "../paginate.js";
import { seg, type QueryValue, type RequestOptions, type Transport } from "../transport.js";

export function resources(t: Transport) {
  return {
  account: {
    /**
     * Get notification preferences
     *
     * Returns which email notifications your account receives. Changing them needs a signed-in session.
     *
     * Token scope: read.
     *
     * `GET /account/notifications`
     * @see https://developer.luodastudio.com/api/reference#AccountController_getNotificationPreferences
     */
    getNotificationPreferences: async (options?: RequestOptions): Promise<NotificationPreferencesView> =>
      t.send({ method: "GET", path: `/account/notifications`, options }),
    /**
     * List a site's collaborators
     *
     * Lists the people invited to work on a site and their roles. Inviting and removing people needs a signed-in session.
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     *
     * `GET /sites/{siteId}/collaborators`
     * @see https://developer.luodastudio.com/api/reference#AccountController_listCollaborators
     */
    listCollaborators: async (siteId: string, options?: RequestOptions): Promise<Array<{ id: string; hasAccount: boolean; invitedEmail: string; role: string; status: string; createdAt: string }>> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/collaborators`, options }),
    /**
     * List your API tokens
     *
     * Lists your personal access tokens with name, prefix, scopes, expiry, last use and revoke date. It never returns the token values themselves.
     *
     * Token scope: read.
     *
     * `GET /account/tokens`
     * @see https://developer.luodastudio.com/api/reference#AccountController_listTokens
     */
    listApiTokens: async (options?: RequestOptions): Promise<ApiTokenSummary[]> =>
      t.send({ method: "GET", path: `/account/tokens`, options }),
    /**
     * Get your account
     *
     * Returns the account the token belongs to, including its id, email and name. Call it first to check that a token works.
     *
     * Token scope: read.
     *
     * `GET /account/me`
     * @see https://developer.luodastudio.com/api/reference#AccountController_me
     */
    getMe: async (options?: RequestOptions): Promise<{ id: string; email: string; name: string; emailVerified: boolean; twoFactorEnabled: boolean; recoveryCodesRemaining: number; onboardingStatus?: "pending" | "completed"; passwordless?: boolean; pendingEmail?: string | null }> =>
      t.send({ method: "GET", path: `/account/me`, options }),
  },
  analytics: {
    /**
     * Export analytics
     *
     * Downloads daily views and visitors per page as CSV. Add ?path= for one page. This needs the Pro plan, and other plans get 403 TIER_REQUIRED.
     *
     * Token scope: read.
     * Rate limit: 10 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/analytics/export.csv`
     * @see https://developer.luodastudio.com/api/reference#AnalyticsController_exportCsv
     */
    exportCsv: async (siteId: string, query?: { path?: QueryValue }, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/analytics/export.csv`, query, as: "text", options }),
    /**
     * Get the store funnel
     *
     * Returns how many visits reached each store step (visit, product view, add to cart, checkout started, paid), each counted once per visit, with the rate from the step before and from all visits. Use ?from= and ?to= as YYYY-MM-DD and ?source= to keep one traffic source, such as Google or direct; sources lists the ones seen. paidUnlinked counts paid orders that couldn't be matched to a visit. The range is limited to your plan's history.
     *
     * Token scope: read.
     * Rate limit: 300 requests per hour per user.
     *
     * `GET /sites/{siteId}/analytics/funnel`
     * @see https://developer.luodastudio.com/api/reference#AnalyticsController_funnel
     */
    getStoreFunnel: async (siteId: string, query?: { from?: QueryValue; source?: QueryValue; to?: QueryValue }, options?: RequestOptions): Promise<StoreFunnel> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/analytics/funnel`, query, options }),
    /**
     * Get goals and A/B tests
     *
     * Returns goal counts and A/B test results (exposures, conversions and conversion rate per variant) for a date range set with ?from= and ?to=.
     *
     * Token scope: read.
     * Rate limit: 300 requests per hour per user.
     *
     * `GET /sites/{siteId}/analytics/growth`
     * @see https://developer.luodastudio.com/api/reference#AnalyticsController_growth
     */
    getGrowth: async (siteId: string, query?: { from?: QueryValue; to?: QueryValue }, options?: RequestOptions): Promise<GrowthSummary> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/analytics/growth`, query, options }),
    /**
     * Get analytics
     *
     * Returns visitor numbers for a site. Use ?from= and ?to= as YYYY-MM-DD, and ?path= for one page. The range is limited to your plan's history: 7 days on Starter and 90 days on Basic. The response's range says what was used.
     *
     * Token scope: read.
     * Rate limit: 300 requests per hour per user.
     *
     * `GET /sites/{siteId}/analytics`
     * @see https://developer.luodastudio.com/api/reference#AnalyticsController_query
     */
    getAnalytics: async (siteId: string, query?: { from?: QueryValue; path?: QueryValue; to?: QueryValue }, options?: RequestOptions): Promise<SiteAnalytics> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/analytics`, query, options }),
    /**
     * Get live visitors
     *
     * Returns how many visitors were active on the site in the last 5 minutes.
     *
     * Token scope: read.
     *
     * `GET /sites/{siteId}/analytics/realtime`
     * @see https://developer.luodastudio.com/api/reference#AnalyticsController_realtime
     */
    getRealtimeAnalytics: async (siteId: string, options?: RequestOptions): Promise<RealtimeAnalytics> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/analytics/realtime`, options }),
  },
  appStore: {
    /**
     * Look up an app from its store link
     *
     * Reads an app's name, a one-line description and its icon from an App Store or Google Play link, for filling in an App store card block. Send appStoreUrl, googlePlayUrl or both; the App Store is read first and Google Play is used when the App Store has no such app. The icon is copied into the site's media library in the folder App icons and counts against the site's media storage; looking up the same app again returns the copy already there. The icon is null when it couldn't be read. Answers 400 for a link that isn't a store page, 404 when the store has no such app and 503 when the store doesn't answer.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 60 requests per hour per user.
     *
     * `POST /sites/{siteId}/app-store/lookup`
     * @see https://developer.luodastudio.com/api/reference#AppStoreController_lookup
     */
    lookup: async (siteId: string, body?: AppStoreLookupBody, options?: RequestOptions): Promise<{ source: "apple" | "google"; name: string; description: string; icon: unknown | null }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/app-store/lookup`, body, options }),
  },
  apps: {
    /**
     * Install an app
     *
     * Turns on a first-party app, such as Bookings, for a site. An app the site can't use yet returns 403 with code APP_UNAVAILABLE and the reason. For Bookings, send an optional IANA timeZone for the business; it is used only when the site has no booking settings yet. For Events, timeZone sets the default zone for new events when the site has no event settings yet; the Bookings time zone is used instead when the site has one. For Courses, timeZone sets the course time zone when the site has no course settings yet, and the Bookings time zone is used instead when the site has one. Loyalty points needs complianceAccepted: true, which accepts responsibility for following the loyalty program and points expiry rules where you sell; without it the call returns 400 with code LOYALTY_COMPLIANCE_REQUIRED. Only the site owner can install Loyalty points.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per hour per user.
     *
     * `POST /sites/{siteId}/apps/{appId}/install`
     * @see https://developer.luodastudio.com/api/reference#AppsController_install
     */
    installApp: async (siteId: string, appId: string, body?: AppsInstallBody, options?: RequestOptions): Promise<AppInstallResult> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/apps/${seg(appId)}/install`, body, options }),
    /**
     * List a site's apps
     *
     * Returns every first-party app with whether it is installed on the site, whether it can be installed (available, with unavailableReason when it can't, for example because of the plan or because the store is off), the workspace it adds to the editor and the block types it adds. Any member of the site can read it, including while the site is locked.
     *
     * Token scope: read.
     * Rate limit: 300 requests per minute per user.
     *
     * `GET /sites/{siteId}/apps`
     * @see https://developer.luodastudio.com/api/reference#AppsController_listForSite
     */
    listSiteApps: async (siteId: string, options?: RequestOptions): Promise<SiteAppEntry[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/apps`, options }),
    /**
     * Remove an app
     *
     * Turns an app off for a site. Its data is kept and comes back if you install the app again, apart from the Bookings calendar feed link, which stops for good. Bookings can't be removed while it has upcoming confirmed bookings: cancel them first, or the call returns 409. Donations can't be removed while it has active monthly or yearly gifts: cancel them first, or the call returns 409 with code DONATIONS_HAS_RECURRING. Events can't be removed while an upcoming event has registrations, and its calendar feed link stops too. Removing Courses stops new enrollments, purchases and unlock emails, while students already enrolled keep reading their lessons.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per hour per user.
     *
     * `POST /sites/{siteId}/apps/{appId}/uninstall`
     * @see https://developer.luodastudio.com/api/reference#AppsController_uninstall
     */
    uninstallApp: async (siteId: string, appId: string, options?: RequestOptions): Promise<AppInstallResult> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/apps/${seg(appId)}/uninstall`, options }),
  },
  automation: {
    /**
     * Create an automation
     *
     * Creates an email sequence that starts when someone subscribes, joins a list, sends a form, buys something, goes quiet, or is added by hand. It can have up to 40 steps, each with a kind: send (an email after delayMinutes), wait (minutes, 1 minute to 90 days), condition (a test of opened_previous, clicked_previous, has_tag, in_list or purchased_since_enrolment, with yes and no each set to a later step's id, next or exit), tag (add or remove a tag) or exit. A step without a kind is a send. Send your own step ids to point checks at later steps. If steps loop back, point at a missing step or can't be reached, you get 400 AUTOMATION_STEPS_INVALID, and the message names each step. Responses include hasBranching, which is true when any step is not a send.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/automations`
     * @see https://developer.luodastudio.com/api/reference#AutomationController_create
     */
    createAutomation: async (siteId: string, body?: AutomationCreateBody, options?: RequestOptions): Promise<Automation> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/automations`, body, options }),
    /**
     * Add a subscriber to an automation
     *
     * Starts an active automation for one confirmed subscriber, named by subscriberId. It won't start a draft or paused automation, or anyone who isn't a confirmed subscriber. Each person goes through an automation once, so someone already in it, or who finished it, gets 409 ALREADY_ENROLLED.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/automations/{id}/enroll`
     * @see https://developer.luodastudio.com/api/reference#AutomationController_enroll
     */
    enroll: async (siteId: string, id: string, body?: AutomationEnrollBody, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/automations/${seg(id)}/enroll`, body, options }),
    /**
     * List automations
     *
     * Lists the site's automated email sequences.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/automations`
     * @see https://developer.luodastudio.com/api/reference#AutomationController_list
     */
    listAutomations: async (siteId: string, options?: RequestOptions): Promise<Automation[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/automations`, options }),
    /**
     * Delete an automation
     *
     * Removes an automation.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `DELETE /sites/{siteId}/automations/{id}`
     * @see https://developer.luodastudio.com/api/reference#AutomationController_remove
     */
    deleteAutomation: async (siteId: string, id: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/automations/${seg(id)}`, options }),
    /**
     * Get automation results
     *
     * Returns enrollment counts and, for each step, its kind, how many people reached it, and how many emails were sent, opened and clicked. A condition step also says how many went each way, as yes and no.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/automations/{id}/stats`
     * @see https://developer.luodastudio.com/api/reference#AutomationController_stats
     */
    getStats: async (siteId: string, id: string, options?: RequestOptions): Promise<AutomationStats> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/automations/${seg(id)}/stats`, options }),
    /**
     * Update an automation
     *
     * Changes an automation's steps, trigger or status. Setting status to paused holds everyone in it where they are; setting it back to active sends each of them their next email, then the rest on schedule. Sending steps replaces the whole list. Change the steps of an automation with branches while it's paused (409 AUTOMATION_PAUSE_TO_EDIT otherwise), and send a kind on every step (409 AUTOMATION_HAS_BRANCHES otherwise). People on a step you removed move to the next step that's still there, or finish.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/automations/{id}`
     * @see https://developer.luodastudio.com/api/reference#AutomationController_update
     */
    updateAutomation: async (siteId: string, id: string, body?: AutomationUpdateBody, options?: RequestOptions): Promise<Automation> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/automations/${seg(id)}`, body, options }),
  },
  billing: {
    /**
     * Get your account credit
     *
     * Returns your account credit balance. Credit is taken off at checkout when you pay for a yearly or longer plan.
     *
     * Token scope: read.
     *
     * `GET /billing/credit`
     * @see https://developer.luodastudio.com/api/reference#BillingController_credit
     */
    getAccountCredit: async (options?: RequestOptions): Promise<{ balanceCents: number; currency: string }> =>
      t.send({ method: "GET", path: `/billing/credit`, options }),
    /**
     * Get your newsletter pack
     *
     * Returns your extra newsletter sending pack, if you have one.
     *
     * Token scope: read.
     *
     * `GET /billing/newsletter-pack`
     * @see https://developer.luodastudio.com/api/reference#BillingController_newsletterPack
     */
    getNewsletterPack: async (options?: RequestOptions): Promise<NewsletterPackInfo> =>
      t.send({ method: "GET", path: `/billing/newsletter-pack`, options }),
    /**
     * List your payments
     *
     * Lists your invoices and receipts, newest first. Send siteId to list one site's payments only; a collaborator with the Billing role gets the owner's payments for that site.
     *
     * Token scope: read.
     *
     * `GET /billing/payments`
     * @see https://developer.luodastudio.com/api/reference#BillingController_payments
     */
    getPayments: async (query?: { siteId?: QueryValue }, options?: RequestOptions): Promise<PaymentRecord[]> =>
      t.send({ method: "GET", path: `/billing/payments`, query, options }),
    /**
     * Get a site's plan
     *
     * Returns the plan subscription for a site you pay for, or null when it has none.
     *
     * Token scope: read.
     * Who can call it: The site owner and collaborators with the Billing role. A Billing collaborator acts on the owner's plan for that one site.
     *
     * `GET /billing/subscription/{siteId}`
     * @see https://developer.luodastudio.com/api/reference#BillingController_subscription
     */
    getSubscription: async (siteId: string, options?: RequestOptions): Promise<{ id: string; tier: PlanTier; period: BillingPeriod; status: SubscriptionStatus; currentPeriodEnd: string; cancelAtPeriodEnd: boolean; vatId?: string | null; billingEmail?: string | null; pendingBillingEmail?: string | null; coveredBy?: { siteId: string; siteName: string } | null; portalAvailable?: boolean; scheduledTier?: PlanTier | null; scheduledAt?: string | null; upgradeProration?: boolean } | null> =>
      t.send({ method: "GET", path: `/billing/subscription/${seg(siteId)}`, options }),
  },
  blog: {
    /**
     * Change several posts at once
     *
     * Publishes, unpublishes or deletes up to 200 posts in one call, given their ids and an op of publish, unpublish or delete. Publishing dates the post now, scheduled posts included, and doesn't email subscribers or share the post; unpublishing turns a live post back into a draft. updated lists the ids that changed and skipped names the posts left alone, with a message such as Already published or This post no longer exists. When a published post is touched the live blog rebuilds in the background while liveUpdating is true. You can make 30 calls a minute.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 30 requests per minute per user.
     *
     * `POST /sites/{siteId}/posts/bulk`
     * @see https://developer.luodastudio.com/api/reference#BlogController_bulk
     */
    bulkUpdatePosts: async (siteId: string, body: BlogBulkBody, options?: RequestOptions): Promise<BulkPostsResult> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/posts/bulk`, body, options }),
    /**
     * Create a post
     *
     * Creates a blog post. Set status to published to make it live, or to scheduled with publishAt. If the slug is already in use, you get 409 SLUG_TAKEN. liveUpdating is true while the live site rebuilds in the background.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/posts`
     * @see https://developer.luodastudio.com/api/reference#BlogController_create
     */
    createPost: async (siteId: string, body: BlogCreateBody, options?: RequestOptions): Promise<BlogPost & { emailError?: string }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/posts`, body, options }),
    /**
     * Create an author
     *
     * Adds an author profile with a name and optional bio.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `POST /sites/{siteId}/authors`
     * @see https://developer.luodastudio.com/api/reference#BlogController_createAuthor
     */
    createAuthor: async (siteId: string, body?: BlogCreateAuthorBody, options?: RequestOptions): Promise<BlogAuthor> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/authors`, body, options }),
    /**
     * Add a poll to a post
     *
     * Attaches a poll to a post, which can have only one.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/posts/{postId}/polls`
     * @see https://developer.luodastudio.com/api/reference#BlogController_createPoll
     */
    createPoll: async (siteId: string, postId: string, body: BlogCreatePollBody, options?: RequestOptions): Promise<Poll | { error: string }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/posts/${seg(postId)}/polls`, body, options }),
    /**
     * Create a blog section
     *
     * Adds a blog section with a title and slug, optionally linked to a newsletter list.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `POST /sites/{siteId}/sections`
     * @see https://developer.luodastudio.com/api/reference#BlogController_createSection
     */
    createSection: async (siteId: string, body: BlogCreateSectionBody, options?: RequestOptions): Promise<BlogSection | { error: string }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/sections`, body, options }),
    /**
     * Delete an author
     *
     * Removes an author profile.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `DELETE /sites/{siteId}/authors/{id}`
     * @see https://developer.luodastudio.com/api/reference#BlogController_deleteAuthor
     */
    deleteAuthor: async (siteId: string, id: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/authors/${seg(id)}`, options }),
    /**
     * Delete a comment
     *
     * Deletes a comment for good.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content, Blog only or Moderator role.
     *
     * `DELETE /sites/{siteId}/comments/{commentId}`
     * @see https://developer.luodastudio.com/api/reference#BlogController_deleteComment
     */
    deleteComment: async (siteId: string, commentId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/comments/${seg(commentId)}`, options }),
    /**
     * Delete a poll
     *
     * Removes a poll.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/polls/{pollId}`
     * @see https://developer.luodastudio.com/api/reference#BlogController_deletePoll
     */
    deletePoll: async (siteId: string, pollId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/polls/${seg(pollId)}`, options }),
    /**
     * Delete a blog section
     *
     * Removes a blog section.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `DELETE /sites/{siteId}/sections/{id}`
     * @see https://developer.luodastudio.com/api/reference#BlogController_deleteSection
     */
    deleteSection: async (siteId: string, id: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/sections/${seg(id)}`, options }),
    /**
     * Dismiss comment reports
     *
     * Clears the visitor reports on a comment and leaves the comment as it is.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content, Blog only or Moderator role.
     *
     * `POST /sites/{siteId}/comments/{commentId}/dismiss-reports`
     * @see https://developer.luodastudio.com/api/reference#BlogController_dismissCommentReports
     */
    dismissCommentReports: async (siteId: string, commentId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/comments/${seg(commentId)}/dismiss-reports`, options }),
    /**
     * Get post access
     *
     * Tells you whether a post is public, password protected or for members, and its paid unlock settings.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/posts/{postId}/access`
     * @see https://developer.luodastudio.com/api/reference#BlogController_getPostAccess
     */
    getPostAccess: async (siteId: string, postId: string, options?: RequestOptions): Promise<{ postId: string; mode: "public" | "password" | "members"; hasPassword: boolean; requiredTierIds: string[]; earlyAccessUntil: string | null; unlockPriceCents: number | null }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/posts/${seg(postId)}/access`, options }),
    /**
     * List a post's co-authors
     *
     * Returns the ids of the co-authors on a post.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/posts/{postId}/authors`
     * @see https://developer.luodastudio.com/api/reference#BlogController_getPostCoAuthors
     */
    listPostCoAuthors: async (siteId: string, postId: string, options?: RequestOptions): Promise<{ coAuthorIds: string[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/posts/${seg(postId)}/authors`, options }),
    /**
     * Get a post version
     *
     * Returns one saved version of a post in full: title, address, excerpt, body, status, tags, categories, featured image, authors and section.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/posts/{postId}/revisions/{revisionId}`
     * @see https://developer.luodastudio.com/api/reference#BlogController_getRevision
     */
    getPostRevision: async (siteId: string, postId: string, revisionId: string, options?: RequestOptions): Promise<BlogPostRevision> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/posts/${seg(postId)}/revisions/${seg(revisionId)}`, options }),
    /**
     * List posts
     *
     * Lists every blog post on the site, including drafts and scheduled posts. Set view to summary to leave out each post's body.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/posts`
     * @see https://developer.luodastudio.com/api/reference#BlogController_list
     */
    listPosts: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue; view?: QueryValue }, options?: RequestOptions): Promise<(BlogPost[]) | (Array<Omit<BlogPost, "body">>) | ({ posts: Array<Omit<BlogPost, "body"> & { body?: string }>; total: number; limit: number; offset: number })> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/posts`, query, options }),
    /**
     * Every item from `listPosts`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#BlogController_list
     */
    iteratePosts: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue; view?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(BlogPost[]) | (Array<Omit<BlogPost, "body">>) | ({ posts: Array<Omit<BlogPost, "body"> & { body?: string }>; total: number; limit: number; offset: number }), { posts: unknown }>["posts"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/posts`, query: { ...query, ...page }, options }), { style: "offset", items: "posts", pageSize: 100 }, options),
    /**
     * List authors
     *
     * Lists the author profiles you can credit on posts.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/authors`
     * @see https://developer.luodastudio.com/api/reference#BlogController_listAuthors
     */
    listAuthors: async (siteId: string, options?: RequestOptions): Promise<BlogAuthor[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/authors`, options }),
    /**
     * List a post's comments
     *
     * Lists every comment on one post, including held and removed ones, with a spam score for each.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content, Blog only or Moderator role.
     *
     * `GET /sites/{siteId}/posts/{postId}/comments/moderation`
     * @see https://developer.luodastudio.com/api/reference#BlogController_listCommentsForModeration
     */
    listPostModerationQueue: async (siteId: string, postId: string, options?: RequestOptions): Promise<unknown[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/posts/${seg(postId)}/comments/moderation`, options }),
    /**
     * Get a post's poll
     *
     * Returns the poll on a post as a list with one item, or an empty list. A post has at most one poll.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/posts/{postId}/polls`
     * @see https://developer.luodastudio.com/api/reference#BlogController_listPostPolls
     */
    listPostPolls: async (siteId: string, postId: string, options?: RequestOptions): Promise<Poll[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/posts/${seg(postId)}/polls`, options }),
    /**
     * List a post's versions
     *
     * Lists the saved versions of a post, newest first, with the title, status, who saved each one and when. A save that changes nothing adds no version. Starter keeps 10 versions per post, Basic 30 and Pro all of them; the oldest go first.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/posts/{postId}/revisions`
     * @see https://developer.luodastudio.com/api/reference#BlogController_listRevisions
     */
    listPostRevisions: async (siteId: string, postId: string, query?: { limit?: QueryValue; offset?: QueryValue }, options?: RequestOptions): Promise<(BlogPostRevisionSummary[]) | ({ revisions: BlogPostRevisionSummary[]; total: number; limit: number; offset: number })> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/posts/${seg(postId)}/revisions`, query, options }),
    /**
     * Every item from `listPostRevisions`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#BlogController_listRevisions
     */
    iterateRevisions: (siteId: string, postId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(BlogPostRevisionSummary[]) | ({ revisions: BlogPostRevisionSummary[]; total: number; limit: number; offset: number }), { revisions: unknown }>["revisions"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/posts/${seg(postId)}/revisions`, query: { ...query, ...page }, options }), { style: "offset", items: "revisions", pageSize: 100 }, options),
    /**
     * List blog sections
     *
     * Lists the blog's sections, which group posts under their own heading and address.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/sections`
     * @see https://developer.luodastudio.com/api/reference#BlogController_listSections
     */
    listSections: async (siteId: string, options?: RequestOptions): Promise<BlogSection[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/sections`, options }),
    /**
     * Get live site status
     *
     * Tells you whether the live site is still rebuilding after a post change, when its published files were last written, and whether comments are on for the published site.
     *
     * Token scope: read.
     *
     * `GET /sites/{siteId}/live-status`
     * @see https://developer.luodastudio.com/api/reference#BlogController_liveStatus
     */
    getLiveStatus: async (siteId: string, options?: RequestOptions): Promise<{ updating: boolean; commentsEnabled?: boolean | null }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/live-status`, options }),
    /**
     * List comments to manage
     *
     * Lists the site's comments with any reports visitors made about them.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content, Blog only or Moderator role.
     *
     * `GET /sites/{siteId}/comments/manage`
     * @see https://developer.luodastudio.com/api/reference#BlogController_manageComments
     */
    listComments: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue; view?: QueryValue }, options?: RequestOptions): Promise<(ManagedComment[]) | (ManagedCommentsPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/comments/manage`, query, options }),
    /**
     * Every item from `listComments`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#BlogController_manageComments
     */
    iterateComments: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue; view?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(ManagedComment[]) | (ManagedCommentsPage), { comments: unknown }>["comments"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/comments/manage`, query: { ...query, ...page }, options }), { style: "offset", items: "comments", pageSize: 100 }, options),
    /**
     * Moderate a comment
     *
     * Sets a comment to visible or removed.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content, Blog only or Moderator role.
     *
     * `POST /sites/{siteId}/comments/{commentId}/moderate`
     * @see https://developer.luodastudio.com/api/reference#BlogController_moderateComment
     */
    moderateComment: async (siteId: string, commentId: string, body: BlogModerateCommentBody, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/comments/${seg(commentId)}/moderate`, body, options }),
    /**
     * Delete a post
     *
     * Deletes a blog post and its saved versions. A published post also leaves the live blog, which rebuilds in the background while liveUpdating is true.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/posts/{postId}`
     * @see https://developer.luodastudio.com/api/reference#BlogController_remove
     */
    deletePost: async (siteId: string, postId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/posts/${seg(postId)}`, options }),
    /**
     * Restore a post version
     *
     * Replaces the post's title, excerpt, body, tags, categories, featured image, authors and section with a saved version, and records the result as a new version. The post keeps its address and status. Restoring onto a published post updates the live site in the background while liveUpdating is true.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/posts/{postId}/revisions/{revisionId}/restore`
     * @see https://developer.luodastudio.com/api/reference#BlogController_restoreRevision
     */
    restorePostRevision: async (siteId: string, postId: string, revisionId: string, options?: RequestOptions): Promise<BlogPost & { liveUpdating?: boolean }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/posts/${seg(postId)}/revisions/${seg(revisionId)}/restore`, options }),
    /**
     * Set post access
     *
     * Makes a post public, password protected or members only, with optional early access and a paid unlock price.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/posts/{postId}/access`
     * @see https://developer.luodastudio.com/api/reference#BlogController_setPostAccess
     */
    setPostAccess: async (siteId: string, postId: string, body: BlogSetPostAccessBody, options?: RequestOptions): Promise<{ postId: string; slug: string; mode: string; hasPassword: boolean; requiredTierIds: string[] }> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/posts/${seg(postId)}/access`, body, options }),
    /**
     * List held comments
     *
     * Lists comments waiting for approval across the whole site, with a spam score for each.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content, Blog only or Moderator role.
     *
     * `GET /sites/{siteId}/comments/moderation`
     * @see https://developer.luodastudio.com/api/reference#BlogController_siteModerationQueue
     */
    listModerationQueue: async (siteId: string, options?: RequestOptions): Promise<Array<{ id: string; postId: string; authorName: string; body: string; createdAt: string; isGuest?: boolean; spamScore: number }>> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/comments/moderation`, options }),
    /**
     * Update a post
     *
     * Updates a blog post. Send title, slug and body every time. For a scheduled post, send publishAt again too, or the publish time resets to now and the post goes live within minutes. Other optional fields you leave out keep their stored values.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/posts/{postId}`
     * @see https://developer.luodastudio.com/api/reference#BlogController_update
     */
    updatePost: async (siteId: string, postId: string, body: BlogUpdateBody, options?: RequestOptions): Promise<BlogPost & { emailError?: string }> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/posts/${seg(postId)}`, body, options }),
    /**
     * Update an author
     *
     * Changes an author profile. Fields you leave out keep their values.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `PUT /sites/{siteId}/authors/{id}`
     * @see https://developer.luodastudio.com/api/reference#BlogController_updateAuthor
     */
    updateAuthor: async (siteId: string, id: string, body?: BlogUpdateAuthorBody, options?: RequestOptions): Promise<BlogAuthor> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/authors/${seg(id)}`, body, options }),
    /**
     * Update a poll
     *
     * Changes a poll. Send question and options every time; an option that keeps its id keeps its votes. Status, closing time, who can see results and requiredTierIds keep their values when left out.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/polls/{pollId}`
     * @see https://developer.luodastudio.com/api/reference#BlogController_updatePoll
     */
    updatePoll: async (siteId: string, pollId: string, body: BlogUpdatePollBody, options?: RequestOptions): Promise<Poll | { error: string }> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/polls/${seg(pollId)}`, body, options }),
    /**
     * Update a blog section
     *
     * Changes a blog section. Send title and slug every time; description and subscriberListId keep their values when left out.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `PUT /sites/{siteId}/sections/{id}`
     * @see https://developer.luodastudio.com/api/reference#BlogController_updateSection
     */
    updateSection: async (siteId: string, id: string, body: BlogUpdateSectionBody, options?: RequestOptions): Promise<BlogSection | { error: string }> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/sections/${seg(id)}`, body, options }),
  },
  bookings: {
    /**
     * List class passes
     *
     * Lists the class passes bought on the site, newest first, up to 500: id, title, status (active, used, expired or revoked), sessionsTotal, sessionsLeft, expiresAt (null when it never expires), serviceIds and services (empty means any service), the customer's id, name and email, the orderId that bought it (null for one you added) and productId.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/bookings/packages`
     * @see https://developer.luodastudio.com/api/reference#BookingPackagesController_list
     */
    listPackages: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue }, options?: RequestOptions): Promise<({ packages: BookingPackage[] }) | ({ packages: BookingPackage[]; total: number; limit: number; offset: number })> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings/packages`, query, options }),
    /**
     * Every item from `listPackages`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#BookingPackagesController_list
     */
    iteratePackages: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<({ packages: BookingPackage[] }) | ({ packages: BookingPackage[]; total: number; limit: number; offset: number }), { packages: unknown }>["packages"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings/packages`, query: { ...query, ...page }, options }), { style: "offset", items: "packages", pageSize: 100 }, options),
    /**
     * List a class's attendees
     *
     * For a booking of a group class, returns that class time: serviceId, serviceName, staffId, staffName, startUtc, endUtc, timeZone, capacity, seatsTaken (counting holds waiting for payment and spots held for the waitlist) and attendees, the people booked, each with bookingId, status, customerName, customerEmail, customerPhone, notes, paymentState and createdAt. waitlistEnabled says whether the class takes a waitlist, and waitlist lists its entries in queue order, each with id, name, email, status (waiting, offered, claimed, expired, left, removed or closed), createdAt and offerExpiresAt. A booking of a one-person service returns 404.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/bookings/{bookingId}/attendees`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_classAttendees
     */
    getClassAttendees: async (siteId: string, bookingId: string, options?: RequestOptions): Promise<BookingClass> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings/${seg(bookingId)}/attendees`, options }),
    /**
     * Download a class's attendees
     *
     * Returns the same attendee list as a CSV file with Name, Email, Phone, Notes, Status, Payment and Booked at columns. Cells that start like a spreadsheet formula are made plain text. Each download is recorded in the site's audit log. A token can download it only if it was created with Include customer and visitor data in exports (the export_personal scope); any other token gets a 403 with the code EXPORT_PERSONAL_REQUIRED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 20 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/bookings/{bookingId}/attendees.csv`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_classAttendeesCsv
     */
    exportClassAttendees: async (siteId: string, bookingId: string, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings/${seg(bookingId)}/attendees.csv`, as: "text", options }),
    /**
     * Create a booking service
     *
     * Adds a bookable service with a name, length, buffers, price, payment mode, capacity and the staff who offer it. A name is required. capacity is how many people can book the same time with the same staff member, from 1 (the default, one person at a time) to 200. Above 1 the service is a group class: each booking takes one spot, and price, deposit and fees are per booking. waitlistEnabled (default true) lets people join a waitlist when a class time is full.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/bookings/services`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_createService
     */
    createService: async (siteId: string, body?: BookingsCreateServiceBody, options?: RequestOptions): Promise<BookingService> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/bookings/services`, body, options }),
    /**
     * Add a staff member
     *
     * Adds a staff member with weekly hours keyed by weekday, 0 for Sunday to 6 for Saturday. Each day takes up to 6 time ranges in 24-hour time. A name is required.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/bookings/staff`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_createStaff
     */
    createStaff: async (siteId: string, body?: BookingsCreateStaffBody, options?: RequestOptions): Promise<BookingStaff> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/bookings/staff`, body, options }),
    /**
     * Add time off
     *
     * Adds time off for one date. Send no time ranges for a whole day off, or send time ranges to replace the usual hours for that date. Each staff member can have one entry per date.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/bookings/staff/{staffId}/time-off`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_createTimeOff
     */
    createTimeOff: async (siteId: string, staffId: string, body: BookingsCreateTimeOffBody, options?: RequestOptions): Promise<BookingTimeOff> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/bookings/staff/${seg(staffId)}/time-off`, body, options }),
    /**
     * Delete a booking service
     *
     * Removes a service. You can't delete a service that has upcoming bookings, so cancel them first, or switch the service off instead.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/bookings/services/{serviceId}`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_deleteService
     */
    deleteService: async (siteId: string, serviceId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/bookings/services/${seg(serviceId)}`, options }),
    /**
     * Delete a staff member
     *
     * Removes a staff member, takes them off every service and deletes their time off. You can't delete a staff member who has upcoming bookings, so cancel them first, or switch the staff member off instead.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/bookings/staff/{staffId}`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_deleteStaff
     */
    deleteStaff: async (siteId: string, staffId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/bookings/staff/${seg(staffId)}`, options }),
    /**
     * Delete time off
     *
     * Removes one time off entry.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/bookings/time-off/{timeOffId}`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_deleteTimeOff
     */
    deleteTimeOff: async (siteId: string, timeOffId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/bookings/time-off/${seg(timeOffId)}`, options }),
    /**
     * Get booking settings
     *
     * Returns the site's booking time zone, slot interval, notice and advance limits, cancellation window, reminder time, notification email, and feedIncludesContact, whether the calendar feed shows customers' email, phone and notes. Until you save the settings, you get the defaults.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/bookings/settings`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_getSettings
     */
    getSettings: async (siteId: string, options?: RequestOptions): Promise<BookingSettings> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings/settings`, options }),
    /**
     * List bookings
     *
     * Lists a site's bookings, 50 at a time, with the customer's name, email, phone and notes. Each booking also has paymentMode, currency, priceCents, paidCents, balanceDueCents, balancePaidAt, refundStatus and refundedCents. A booking that has been moved also has rescheduleCount, rescheduledAt and rescheduledBy (customer or owner). Set view to upcoming (the default, soonest first), past (most recent first) or cancelled (most recently canceled first), and narrow it to one person with staffId. Past holds bookings that have ended and every booking marked completed or no_show. A booking for a group class also has capacity and seatsTaken, the spots taken at its time with its staff member, counting holds waiting for payment. When nextCursor is not null, send it back as cursor for the next page.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/bookings`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_listBookings
     */
    listBookings: async (siteId: string, query?: { cursor?: QueryValue; staffId?: QueryValue; view?: QueryValue }, options?: RequestOptions): Promise<BookingListPage> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings`, query, options }),
    /**
     * Every item from `listBookings`, fetched page by page.
     *
     * Pages of the API's fixed size. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#BookingsController_listBookings
     */
    iterateBookings: (siteId: string, query?: Omit<{ cursor?: QueryValue; staffId?: QueryValue; view?: QueryValue }, "cursor" | "limit">, options?: PageOptions): AsyncIterable<Extract<BookingListPage, { bookings: unknown }>["bookings"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings`, query: { ...query, ...page }, options }), { style: "cursor", items: "bookings", pageSize: 0 }, options),
    /**
     * List booking services
     *
     * Lists the services people can book, in display order.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/bookings/services`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_listServices
     */
    listServices: async (siteId: string, options?: RequestOptions): Promise<BookingService[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings/services`, options }),
    /**
     * List booking staff
     *
     * Lists the staff members who take bookings, in display order.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/bookings/staff`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_listStaff
     */
    listStaff: async (siteId: string, options?: RequestOptions): Promise<BookingStaff[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings/staff`, options }),
    /**
     * List time off
     *
     * Lists a staff member's time off and special hours by date. Narrow it with from and to, both YYYY-MM-DD.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/bookings/staff/{staffId}/time-off`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_listTimeOff
     */
    listTimeOff: async (siteId: string, staffId: string, query?: { from?: QueryValue; to?: QueryValue }, options?: RequestOptions): Promise<BookingTimeOff[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings/staff/${seg(staffId)}/time-off`, query, options }),
    /**
     * Check booking payments
     *
     * Says whether the site can take payment for bookings: ready, the reason when it can't (platform_off, store_off, no_account, onboarding or disconnected), feeBps, the platform fee in hundredths of a percent, and upcomingPaidBookings, how many paid bookings haven't ended yet. You can only save a paid service switched on while ready is true.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/bookings/payments`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_paymentsReadiness
     */
    getPayments: async (siteId: string, options?: RequestOptions): Promise<BookingPayments> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings/payments`, options }),
    /**
     * Preview availability
     *
     * Lists the open start times for one service between from and to (both YYYY-MM-DD, at most 31 days), in the business time zone, with the staff members free at each time. Narrow it to one person with staffId. Returns at most the first 1,000 times, and truncated is true when there are more. Times that a confirmed booking blocks, with that booking's own buffers, are left out. For a group class (capacity above 1), a time stays open while it has spots: seatsLeft is the spots left across the staff, staffSeatsLeft the spots left with each staff member, and another service's booking still blocks the time.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per minute per user.
     *
     * `GET /sites/{siteId}/bookings/availability-preview`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_previewAvailability
     */
    previewAvailability: async (siteId: string, query?: { from?: QueryValue; serviceId?: QueryValue; staffId?: QueryValue; to?: QueryValue }, options?: RequestOptions): Promise<BookingAvailabilityPreview> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings/availability-preview`, query, options }),
    /**
     * List times to move a booking to
     *
     * Lists the open start times a confirmed booking can move to between from and to (both YYYY-MM-DD, at most 31 days), in the business time zone. The booking keeps its own length and buffers, and its current time counts as free. Minimum notice and how far ahead people can book don't apply, but times in the past never show. Narrow it to one person with staffId.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per minute per user.
     *
     * `GET /sites/{siteId}/bookings/{bookingId}/open-times`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_rescheduleTimes
     */
    listRescheduleTimes: async (siteId: string, bookingId: string, query?: { from?: QueryValue; staffId?: QueryValue; to?: QueryValue }, options?: RequestOptions): Promise<BookingAvailabilityPreview> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/bookings/${seg(bookingId)}/open-times`, query, options }),
    /**
     * Mark a booking completed or a no-show
     *
     * Sets status to completed or no_show once a booking has started, or back to confirmed to undo it. No email is sent and no money moves. A booking that hasn't started returns 409, and so does a canceled one. Completed and no-show bookings keep their time blocked and show in the past view.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/bookings/{bookingId}/status`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_setAttendance
     */
    setAttendance: async (siteId: string, bookingId: string, body: BookingsSetAttendanceBody, options?: RequestOptions): Promise<Booking> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/bookings/${seg(bookingId)}/status`, body, options }),
    /**
     * Update a booking service
     *
     * Changes the fields you send on a service. Lowering capacity below the bookings a time already has cancels nobody: those bookings stay, and nobody else can book that time.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/bookings/services/{serviceId}`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_updateService
     */
    updateService: async (siteId: string, serviceId: string, body?: BookingsUpdateServiceBody, options?: RequestOptions): Promise<BookingService> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/bookings/services/${seg(serviceId)}`, body, options }),
    /**
     * Update booking settings
     *
     * Changes any of the booking settings. Fields you leave out keep their current values. feedIncludesContact is off by default, and only the site owner can change it.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/bookings/settings`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_updateSettings
     */
    updateSettings: async (siteId: string, body?: BookingsUpdateSettingsBody, options?: RequestOptions): Promise<BookingSettings> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/bookings/settings`, body, options }),
    /**
     * Update a staff member
     *
     * Changes the fields you send on a staff member. If you send weekly hours, they replace the old ones as a whole.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/bookings/staff/{staffId}`
     * @see https://developer.luodastudio.com/api/reference#BookingsController_updateStaff
     */
    updateStaff: async (siteId: string, staffId: string, body?: BookingsUpdateStaffBody, options?: RequestOptions): Promise<BookingStaff> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/bookings/staff/${seg(staffId)}`, body, options }),
    /**
     * Offer a waitlist spot now
     *
     * Offers a free spot in the class to one person on its waitlist, ahead of the queue. It holds the spot for 2 hours, or until 1 hour before the class starts if that's sooner, and emails them a link to claim it. They must still be waiting. When no spot is free the answer is 409 with code SLOT_FULL, and a class that starts too soon returns 409 with code WAITLIST_OFF. Returns waitlist, the class time's entries in queue order. Spots that open are offered automatically every minute, so you only need this to skip the queue.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/bookings/waitlist-entries/{entryId}/offer`
     * @see https://developer.luodastudio.com/api/reference#BookingWaitlistController_offer
     */
    offerWaitlistSpot: async (siteId: string, entryId: string, options?: RequestOptions): Promise<{ waitlist: BookingWaitlistEntry[] }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/bookings/waitlist-entries/${seg(entryId)}/offer`, options }),
    /**
     * Remove someone from a waitlist
     *
     * Takes a waiting person off a class waitlist, or withdraws a spot offered to them and releases it for the next person. They get no email. Returns waitlist, the class time's entries in queue order. An entry that already ended returns 409 with code WAITLIST_NOT_FOUND.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/bookings/waitlist-entries/{entryId}`
     * @see https://developer.luodastudio.com/api/reference#BookingWaitlistController_remove
     */
    removeWaitlistEntry: async (siteId: string, entryId: string, options?: RequestOptions): Promise<{ waitlist: BookingWaitlistEntry[] }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/bookings/waitlist-entries/${seg(entryId)}`, options }),
  },
  cms: {
    /**
     * Create a collection
     *
     * Creates a collection. name, fields and titleField are required. slug is the address prefix: lowercase letters, numbers and single hyphens, up to 60 characters, made from the name when left out. Addresses the site uses itself, like blog, store and events, are refused. fields is a list of up to 30 fields, each with a key (starts with a letter; lowercase letters, numbers and underscores), a label, a type (text, longText, richText, number, date, image, link, switch or choice), required, and choices for a choice field. titleField names a text field. Invalid input returns 400 with problems, one per field. An address another collection uses returns 409.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/cms/collections`
     * @see https://developer.luodastudio.com/api/reference#CmsController_createCollection
     */
    createCollection: async (siteId: string, body: CmsCreateCollectionBody, options?: RequestOptions): Promise<CmsSaveResult<CmsCollection>> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/cms/collections`, body, options }),
    /**
     * Create an item
     *
     * Creates an item. values holds one value per field key: text for text, long text, rich text, link and choice fields, a number for number fields, YYYY-MM-DD for date fields, true or false for switch fields, and a /media/ path from this site's media library for image fields. The title field is required. slug is made from the title when left out. status is draft (the default) or published. seoTitle, seoDescription, coverImageUrl (a /media/ path) and sortOrder are optional. Invalid values return 400 with problems, one per field. A published item appears on the live site at /<collection>/<slug> once it updates.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/cms/collections/{collectionId}/items`
     * @see https://developer.luodastudio.com/api/reference#CmsController_createItem
     */
    createItem: async (siteId: string, collectionId: string, body: CmsCreateItemBody, options?: RequestOptions): Promise<CmsSaveResult<CmsItem>> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/cms/collections/${seg(collectionId)}/items`, body, options }),
    /**
     * Delete a collection
     *
     * Deletes a collection and all of its items. Their pages leave the live site when it updates.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/cms/collections/{collectionId}`
     * @see https://developer.luodastudio.com/api/reference#CmsController_deleteCollection
     */
    deleteCollection: async (siteId: string, collectionId: string, options?: RequestOptions): Promise<{ ok: true; liveUpdating: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/cms/collections/${seg(collectionId)}`, options }),
    /**
     * Delete an item
     *
     * Deletes an item. A published item's page leaves the live site when it updates.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/cms/collections/{collectionId}/items/{itemId}`
     * @see https://developer.luodastudio.com/api/reference#CmsController_deleteItem
     */
    deleteItem: async (siteId: string, collectionId: string, itemId: string, options?: RequestOptions): Promise<{ ok: true; liveUpdating: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/cms/collections/${seg(collectionId)}/items/${seg(itemId)}`, options }),
    /**
     * Get a collection
     *
     * Returns one collection with its fields and item counts. 404 when it isn't one of this site's collections.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/cms/collections/{collectionId}`
     * @see https://developer.luodastudio.com/api/reference#CmsController_getCollection
     */
    getCollection: async (siteId: string, collectionId: string, options?: RequestOptions): Promise<CmsCollection> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/cms/collections/${seg(collectionId)}`, options }),
    /**
     * Get an item
     *
     * Returns one item with its field values.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/cms/collections/{collectionId}/items/{itemId}`
     * @see https://developer.luodastudio.com/api/reference#CmsController_getItem
     */
    getItem: async (siteId: string, collectionId: string, itemId: string, options?: RequestOptions): Promise<CmsItem> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/cms/collections/${seg(collectionId)}/items/${seg(itemId)}`, options }),
    /**
     * List collections
     *
     * Returns every collection with its address, fields, title field, itemCount and publishedCount, and limits: collectionsPerSite (20), itemsPerCollection (2000), itemsPerSite (5000) and siteItems, the items the site has now.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/cms/collections`
     * @see https://developer.luodastudio.com/api/reference#CmsController_listCollections
     */
    listCollections: async (siteId: string, options?: RequestOptions): Promise<CmsCollectionList> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/cms/collections`, options }),
    /**
     * List items
     *
     * Returns a page of a collection's items in sort order, with total. limit is 1 to 100 (25 by default) and offset skips that many. q searches titles and addresses. status is draft or published.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/cms/collections/{collectionId}/items`
     * @see https://developer.luodastudio.com/api/reference#CmsController_listItems
     */
    listItems: async (siteId: string, collectionId: string, query?: { limit?: QueryValue; offset?: QueryValue; q?: QueryValue; status?: QueryValue }, options?: RequestOptions): Promise<CmsItemPage> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/cms/collections/${seg(collectionId)}/items`, query, options }),
    /**
     * Every item from `listItems`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#CmsController_listItems
     */
    iterateItems: (siteId: string, collectionId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue; q?: QueryValue; status?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<CmsItemPage, { items: unknown }>["items"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/cms/collections/${seg(collectionId)}/items`, query: { ...query, ...page }, options }), { style: "offset", items: "items", pageSize: 100 }, options),
    /**
     * Get published collection data
     *
     * Returns every collection with only its published items, the same data the published site renders. The editor uses it to show collection blocks in the preview.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/cms/preview`
     * @see https://developer.luodastudio.com/api/reference#CmsController_preview
     */
    getPreview: async (siteId: string, options?: RequestOptions): Promise<CmsPreviewData> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/cms/preview`, options }),
    /**
     * Update a collection
     *
     * Replaces a collection's name, address, description, fields and title field, with the same rules as creating one. Values for a removed field stay on the items but are no longer shown. Changing the address moves every item page, and the old addresses redirect once the live site updates. When the collection has published items, the live site updates on its own and liveUpdating says so.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/cms/collections/{collectionId}`
     * @see https://developer.luodastudio.com/api/reference#CmsController_updateCollection
     */
    updateCollection: async (siteId: string, collectionId: string, body: CmsUpdateCollectionBody, options?: RequestOptions): Promise<CmsSaveResult<CmsCollection>> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/cms/collections/${seg(collectionId)}`, body, options }),
    /**
     * Update an item
     *
     * Replaces an item's values and settings, with the same rules as creating one. Settings you leave out of the body keep their current values. Changing the slug of a published item redirects its old address once the live site updates.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/cms/collections/{collectionId}/items/{itemId}`
     * @see https://developer.luodastudio.com/api/reference#CmsController_updateItem
     */
    updateItem: async (siteId: string, collectionId: string, itemId: string, body: CmsUpdateItemBody, options?: RequestOptions): Promise<CmsSaveResult<CmsItem>> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/cms/collections/${seg(collectionId)}/items/${seg(itemId)}`, body, options }),
  },
  commerce: {
    /**
     * Add an order note
     *
     * Adds a private note to an order.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/orders/{orderId}/notes`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_addOrderNote
     */
    addOrderNote: async (siteId: string, orderId: string, body: CommerceAddOrderNoteBody, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}/notes`, body, options }),
    /**
     * Create a collection
     *
     * Adds a collection with a title, slug, price and the posts it includes.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/collections`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_createCollection
     */
    createCollection: async (siteId: string, body: CommerceCreateCollectionBody, options?: RequestOptions): Promise<Collection> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/collections`, body, options }),
    /**
     * Create a coupon
     *
     * Adds a discount code or an automatic discount: percent, fixed amount, buy X get Y, or tiered by order size. Set appliesTo to memberships for a code members enter when they join: percent or fixed only, optional tier productIds, and duration once, repeating (with durationMonths, 1 to 36) or forever.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 600 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/coupons`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_createCoupon
     */
    createCoupon: async (siteId: string, body: CommerceCreateCouponBody, options?: RequestOptions): Promise<Coupon> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/coupons`, body, options }),
    /**
     * Create a price tier
     *
     * Adds a named discount tier with a percentage off.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     *
     * `POST /sites/{siteId}/price-tiers`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_createPriceTier
     */
    createPriceTier: async (siteId: string, body: CommerceCreatePriceTierBody, options?: RequestOptions): Promise<PriceTier> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/price-tiers`, body, options }),
    /**
     * Create a product
     *
     * Adds a product. Title, slug, priceCents, productType and status are required. A digital product needs its download file, so create it with Create a product with its file instead (gift cards and memberships don't need one). personalisation takes up to 5 fields buyers fill in: text (maxLength 1 to 200), choice (2 to 20 choices, each with an optional surchargeCents) or checkbox (optional surchargeCents), each with a label and required. Keep each field's key when you send it back so carts and orders still match it. returnableWhenPersonalised lets buyers return personalized items through the site; it is off by default. infoSections takes up to 4 titled sections ({ title up to 60 characters, body up to 10,000 }) shown as collapsible sections under the description on the product page, with the same formatting as the description; send [] to remove them, or leave the field out to keep them. For a pre-order, set backorderPolicy to preorder and availableOn to the release date (YYYY-MM-DD); preorderMessage (up to 140 characters) shows on the product page. ageRestriction is { minAge: 18 } or { minAge: 21 } and makes buyers confirm their age at checkout; a different age returns 400 with code AGE_RESTRICTION_INVALID and a date that isn't real returns code PREORDER_DATE_INVALID. An update that doesn't send these three fields leaves them as they are.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/products`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_createProduct
     */
    createProduct: async (siteId: string, body: CommerceCreateProductBody, options?: RequestOptions): Promise<Product> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/products`, body, options }),
    /**
     * Create a product with its file
     *
     * Adds a digital product and the file buyers download in one multipart request: the product as JSON in a field named product, then the file in a field named file.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per hour per user.
     *
     * `POST /sites/{siteId}/products/with-download`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_createProductWithDownload
     */
    createProductWithDownload: async (siteId: string, body: CommerceCreateProductWithDownloadBody | FormData, options?: RequestOptions): Promise<Product> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/products/with-download`, multipart: body, options }),
    /**
     * Add a shipment
     *
     * Records a shipment for some or all of an order's items, with carrier and tracking number.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/orders/{orderId}/shipments`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_createShipment
     */
    createShipment: async (siteId: string, orderId: string, body: CommerceCreateShipmentBody, options?: RequestOptions): Promise<{ ok: boolean; shipment: Shipment; fulfillmentStatus: FulfillmentStatus }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}/shipments`, body, options }),
    /**
     * Get a customer's credit
     *
     * Returns a customer's store credit balance and its history, newest first. Each row has a kind: refund, spend, restore, grant, adjust or erased.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/customers/{customerId}/credit`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_customerCredit
     */
    getCustomerCredit: async (siteId: string, customerId: string, options?: RequestOptions): Promise<StoreCreditView> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/customers/${seg(customerId)}/credit`, options }),
    /**
     * Approve or reject a return
     *
     * Approves or rejects a return request, with an optional note.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     *
     * `POST /sites/{siteId}/returns/{returnId}/decision`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_decideReturn
     */
    decideReturn: async (siteId: string, returnId: string, body?: CommerceDecideReturnBody, options?: RequestOptions): Promise<ReturnRequest> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/returns/${seg(returnId)}/decision`, body, options }),
    /**
     * Delete a coupon
     *
     * Removes a coupon.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `DELETE /sites/{siteId}/coupons/{couponId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_deleteCoupon
     */
    deleteCoupon: async (siteId: string, couponId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/coupons/${seg(couponId)}`, options }),
    /**
     * Delete a price tier
     *
     * Removes a discount tier.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     *
     * `DELETE /sites/{siteId}/price-tiers/{tierId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_deletePriceTier
     */
    deletePriceTier: async (siteId: string, tierId: string, options?: RequestOptions): Promise<{ ok: true }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/price-tiers/${seg(tierId)}`, options }),
    /**
     * Delete a product
     *
     * Removes a product from the store.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/products/{productId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_deleteProduct
     */
    deleteProduct: async (siteId: string, productId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/products/${seg(productId)}`, options }),
    /**
     * Remove a product file
     *
     * Removes the downloadable file from a product. A digital product that isn't a gift card or membership can't lose its file, so upload a replacement instead.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/products/{productId}/download`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_deleteProductDownload
     */
    deleteProductDownload: async (siteId: string, productId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/products/${seg(productId)}/download`, options }),
    /**
     * Export orders for accounting
     *
     * Downloads sales, refunds and platform fees between two dates as a CSV that QuickBooks Online or Xero can import as bank transactions. Set format to quickbooks or xero, and from and to as YYYY-MM-DD dates, at most three years apart. Each row is one transaction, with subtotal, discount, shipping, tax and gift card amounts broken out and the order's currency on every row. A range with more than 50,000 sales, refunds or invoice payments is refused with a 400 and the code ACCOUNTING_RANGE_TOO_LARGE. Dates are written DD/MM/YYYY. Text that starts with =, +, - or @ is prefixed with an apostrophe so spreadsheets don't run it. The site's activity log records each export. A token can download it only if it was created with Include customer and visitor data in exports (the export_personal scope); any other token gets a 403 with the code EXPORT_PERSONAL_REQUIRED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/orders/accounting.csv`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_exportAccounting
     */
    exportAccounting: async (siteId: string, query: { format: QueryValue; from: QueryValue; to: QueryValue }, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/orders/accounting.csv`, query, as: "text", options }),
    /**
     * Export orders
     *
     * Downloads the store's orders as CSV. Takes the same filters as List orders (?status=, ?toShip=true, ?q=, ?fulfilment=, ?date=, ?preorder=true, ?payLink= and ?customerId=), so the file holds the orders a filtered list shows; with none it holds every order. A token can download it only if it was created with Include customer and visitor data in exports (the export_personal scope); any other token gets a 403 with the code EXPORT_PERSONAL_REQUIRED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/orders/export.csv`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_exportOrders
     */
    exportOrders: async (siteId: string, query?: { customerId?: QueryValue; date?: QueryValue; fulfilment?: QueryValue; payLink?: QueryValue; preorder?: QueryValue; q?: QueryValue; status?: QueryValue; toShip?: QueryValue }, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/orders/export.csv`, query, as: "text", options }),
    /**
     * Export products
     *
     * Downloads the store's products as CSV. Narrow it with ?q= (searches the title, slug, SKU, barcode and category) and ?status= (active or draft), the same filters as List products.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/products/export.csv`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_exportProducts
     */
    exportProducts: async (siteId: string, query?: { q?: QueryValue; status?: QueryValue }, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/products/export.csv`, query, as: "text", options }),
    /**
     * Get a collection
     *
     * Returns one collection.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/collections/{collectionId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_getCollection
     */
    getCollection: async (siteId: string, collectionId: string, options?: RequestOptions): Promise<Collection> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/collections/${seg(collectionId)}`, options }),
    /**
     * Get a coupon
     *
     * Returns one coupon.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/coupons/{couponId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_getCoupon
     */
    getCoupon: async (siteId: string, couponId: string, options?: RequestOptions): Promise<Coupon> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/coupons/${seg(couponId)}`, options }),
    /**
     * Get a customer
     *
     * Returns one customer with their store credit balance and order count.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/customers/{customerId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_getCustomerDetail
     */
    getCustomerDetail: async (siteId: string, customerId: string, options?: RequestOptions): Promise<{ customer: Customer; creditBalanceCents: number; orderCount: number }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/customers/${seg(customerId)}`, options }),
    /**
     * Get an order
     *
     * Returns one order with its items, totals, buyer and shipping details.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/orders/{orderId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_getOrder
     */
    getOrder: async (siteId: string, orderId: string, options?: RequestOptions): Promise<OrderDetail> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}`, options }),
    /**
     * Get a product
     *
     * Returns one product with its variants and stock.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/products/{productId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_getProduct
     */
    getProduct: async (siteId: string, productId: string, options?: RequestOptions): Promise<Product> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/products/${seg(productId)}`, options }),
    /**
     * Import a catalog from another store
     *
     * Imports products from a Shopify, Squarespace or OpenCart CSV export. Set rehostImages to copy product images into the site.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /sites/{siteId}/products/import/external`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_importExternalCatalog
     */
    importExternalCatalog: async (siteId: string, body: CommerceImportExternalCatalogBody, options?: RequestOptions): Promise<ExternalCatalogImportResult> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/products/import/external`, body, options }),
    /**
     * Import products
     *
     * Adds products from CSV text in the csv field. A row whose slug already exists updates that product.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /sites/{siteId}/products/import`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_importProducts
     */
    importProducts: async (siteId: string, body: CommerceImportProductsBody, options?: RequestOptions): Promise<ProductImportResult> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/products/import`, body, options }),
    /**
     * List abandoned carts
     *
     * Lists checkouts that buyers started but didn't finish, newest first, with buyer email and value.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/abandoned-carts`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listAbandonedCarts
     */
    listAbandonedCarts: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue }, options?: RequestOptions): Promise<(AbandonedCart[]) | (AbandonedCartsPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/abandoned-carts`, query, options }),
    /**
     * Every item from `listAbandonedCarts`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listAbandonedCarts
     */
    iterateAbandonedCarts: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(AbandonedCart[]) | (AbandonedCartsPage), { carts: unknown }>["carts"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/abandoned-carts`, query: { ...query, ...page }, options }), { style: "offset", items: "carts", pageSize: 100 }, options),
    /**
     * List collections
     *
     * Lists collections, which sell a group of blog posts as one purchase.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/collections`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listCollections
     */
    listCollections: async (siteId: string, options?: RequestOptions): Promise<Collection[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/collections`, options }),
    /**
     * List coupons
     *
     * Lists the store's discount codes and automatic discounts.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/coupons`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listCoupons
     */
    listCoupons: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue }, options?: RequestOptions): Promise<(Coupon[]) | (CouponsPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/coupons`, query, options }),
    /**
     * Every item from `listCoupons`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listCoupons
     */
    iterateCoupons: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(Coupon[]) | (CouponsPage), { coupons: unknown }>["coupons"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/coupons`, query: { ...query, ...page }, options }), { style: "offset", items: "coupons", pageSize: 100 }, options),
    /**
     * List customers
     *
     * Lists the store's customers, newest first. Filter with ?tag= or ?tier=, or look one up with ?email=. Send ?limit= (1 to 100, default 20) and ?offset= to get one page back as { customers, total, limit, offset } instead of the whole list. Each customer on a page also carries orderCount, the number of paid orders, and spentCents, what those orders came to in the store currency after refunds.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/customers`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listCustomers
     */
    listCustomers: async (siteId: string, query?: { email?: QueryValue; limit?: QueryValue; offset?: QueryValue; q?: QueryValue; tag?: QueryValue; tier?: QueryValue }, options?: RequestOptions): Promise<(Customer[]) | (CustomersPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/customers`, query, options }),
    /**
     * Every item from `listCustomers`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listCustomers
     */
    iterateCustomers: (siteId: string, query?: Omit<{ email?: QueryValue; limit?: QueryValue; offset?: QueryValue; q?: QueryValue; tag?: QueryValue; tier?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(Customer[]) | (CustomersPage), { customers: unknown }>["customers"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/customers`, query: { ...query, ...page }, options }), { style: "offset", items: "customers", pageSize: 100 }, options),
    /**
     * List gift cards
     *
     * Lists the gift cards sold by the store and their balances, newest first, up to 500 at a time. Set ?limit= (1 to 500) for a smaller page, and send the id of the last card you have as ?after= for the next one.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/gift-cards`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listGiftCards
     */
    listGiftCards: async (siteId: string, query?: { after?: QueryValue; limit?: QueryValue }, options?: RequestOptions): Promise<GiftCard[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/gift-cards`, query, options }),
    /**
     * Every item from `listGiftCards`, fetched page by page.
     *
     * Pages of 500 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listGiftCards
     */
    iterateGiftCards: (siteId: string, query?: Omit<{ after?: QueryValue; limit?: QueryValue }, "after" | "limit">, options?: PageOptions): AsyncIterable<Extract<GiftCard[], readonly unknown[]>[number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/gift-cards`, query: { ...query, ...page }, options }), { style: "after", items: null, pageSize: 500 }, options),
    /**
     * List orders
     *
     * Lists the store's orders. Filter with ?status= (pending, paid, canceled or refunded), ?fulfilment= (ship, pickup or local_delivery) and ?date= (YYYY-MM-DD, the pickup or delivery day), add ?preorder=true for orders with a pre-order line, ?payLink= for the orders from one payment link or ?customerId= for one customer's orders (matched on the customer's email; 404 when the customer isn't on this site), ?q= to search the order number, the buyer's name or email (up to 200 characters, case-insensitive) or ?toShip=true for paid orders with a shipping address that aren't fully shipped yet, and page with ?limit= (up to 500) and ?offset=. With ?withTotal=true the response is { orders, total } instead of a bare list, where total counts every order that matches the filters. A pre-order line has preorder true and expectedShipOn (the release date, or null when none was set); a line for an age-restricted product has minAge, and the order has ageConfirmedAt and ageConfirmedMin from the buyer's confirmation.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/orders`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listOrders
     */
    listOrders: async (siteId: string, query?: { customerId?: QueryValue; date?: QueryValue; fulfilment?: QueryValue; limit?: QueryValue; offset?: QueryValue; payLink?: QueryValue; preorder?: QueryValue; q?: QueryValue; status?: QueryValue; toShip?: QueryValue; withTotal?: QueryValue }, options?: RequestOptions): Promise<(Order[]) | (OrderPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/orders`, query, options }),
    /**
     * Every item from `listOrders`, fetched page by page.
     *
     * Pages of 500 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listOrders
     */
    iterateOrders: (siteId: string, query?: Omit<{ customerId?: QueryValue; date?: QueryValue; fulfilment?: QueryValue; limit?: QueryValue; offset?: QueryValue; payLink?: QueryValue; preorder?: QueryValue; q?: QueryValue; status?: QueryValue; toShip?: QueryValue; withTotal?: QueryValue }, "limit" | "offset" | "withTotal">, options?: PageOptions): AsyncIterable<Extract<(Order[]) | (OrderPage), readonly unknown[]>[number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/orders`, query: { ...query, ...page }, options }), { style: "offset", items: null, pageSize: 500 }, options),
    /**
     * List price tiers
     *
     * Lists the discount tiers you can give to wholesale or other special customers.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/price-tiers`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listPriceTiers
     */
    listPriceTiers: async (siteId: string, options?: RequestOptions): Promise<PriceTier[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/price-tiers`, options }),
    /**
     * List products
     *
     * Lists every product in the store, including drafts. Send ?limit= (1 to 100, default 20) and ?offset= to get one page back as { products, total, limit, offset, counts } instead of the whole list; a paged call also takes ?q= (title, address, SKU, barcode or category) and ?status=active or draft.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/products`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listProducts
     */
    listProducts: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue; q?: QueryValue; status?: QueryValue }, options?: RequestOptions): Promise<(Product[]) | (ProductsPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/products`, query, options }),
    /**
     * Every item from `listProducts`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listProducts
     */
    iterateProducts: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue; q?: QueryValue; status?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(Product[]) | (ProductsPage), { products: unknown }>["products"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/products`, query: { ...query, ...page }, options }), { style: "offset", items: "products", pageSize: 100 }, options),
    /**
     * List refunds
     *
     * Lists the refunds made on an order.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/orders/{orderId}/refunds`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listRefunds
     */
    listOrderRefunds: async (siteId: string, orderId: string, options?: RequestOptions): Promise<Refund[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}/refunds`, options }),
    /**
     * List returns
     *
     * Lists return requests. Filter with ?status= (requested, approved, rejected, received or closed).
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     *
     * `GET /sites/{siteId}/returns`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listReturns
     */
    listReturns: async (siteId: string, query?: { status?: QueryValue }, options?: RequestOptions): Promise<{ returns: ReturnRequest[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/returns`, query, options }),
    /**
     * List product reviews
     *
     * Lists product reviews. Filter with ?status= (pending, approved or removed). A review with photos lists them in photos.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/reviews`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listReviews
     */
    listReviews: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue; status?: QueryValue }, options?: RequestOptions): Promise<(Review[]) | (ReviewsPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/reviews`, query, options }),
    /**
     * Every item from `listReviews`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listReviews
     */
    iterateReviews: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue; status?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(Review[]) | (ReviewsPage), { reviews: unknown }>["reviews"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/reviews`, query: { ...query, ...page }, options }), { style: "offset", items: "reviews", pageSize: 100 }, options),
    /**
     * List shipments
     *
     * Lists the shipments recorded for an order.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/orders/{orderId}/shipments`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listShipments
     */
    listShipments: async (siteId: string, orderId: string, options?: RequestOptions): Promise<Shipment[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}/shipments`, options }),
    /**
     * List tips
     *
     * Lists the tips visitors sent through the tip jar, newest first.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/tips`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listTips
     */
    listTips: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue }, options?: RequestOptions): Promise<(Tip[]) | (TipsPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/tips`, query, options }),
    /**
     * Every item from `listTips`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#CommerceController_listTips
     */
    iterateTips: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(Tip[]) | (TipsPage), { tips: unknown }>["tips"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/tips`, query: { ...query, ...page }, options }), { style: "offset", items: "tips", pageSize: 100 }, options),
    /**
     * Moderate a product review
     *
     * Approves or removes a product review. To approve a review with photos, send the ids of the photos you checked in photoIds. If the review holds a photo you didn't list, the answer is a 409 with the code REVIEW_PHOTOS_CHANGED: list the reviews again, check the photos and retry.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/reviews/{reviewId}/moderate`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_moderateReview
     */
    moderateReview: async (siteId: string, reviewId: string, body: CommerceModerateReviewBody, options?: RequestOptions): Promise<Review> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/reviews/${seg(reviewId)}/moderate`, body, options }),
    /**
     * List order edits
     *
     * Lists the edits made to an order.
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     *
     * `GET /sites/{siteId}/orders/{orderId}/edits`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_orderEditHistory
     */
    listOrderEdits: async (siteId: string, orderId: string, options?: RequestOptions): Promise<{ edits: OrderEdit[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}/edits`, options }),
    /**
     * Get a review photo
     *
     * Returns one photo a buyer added to a review, whatever the review's status, so you can check it before approving. Buyers can add up to 3 JPEG, PNG, WebP or GIF photos, 5 MB each, when settings.commerce.reviewPhotos is true; location and camera details are removed. Each review in List product reviews lists its photos with id, type, size and createdAt.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/reviews/{reviewId}/photos/{photoId}/owner`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_ownerReviewPhoto
     */
    getReviewPhoto: async (siteId: string, reviewId: string, photoId: string, options?: RequestOptions): Promise<Blob> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/reviews/${seg(reviewId)}/photos/${seg(photoId)}/owner`, as: "blob", options }),
    /**
     * Get a packing slip
     *
     * Returns a printable HTML packing slip for an order.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/orders/{orderId}/packing-slip`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_packingSlip
     */
    getPackingSlip: async (siteId: string, orderId: string, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}/packing-slip`, as: "text", options }),
    /**
     * Receive a return
     *
     * Marks returned goods as received and can restock them. A token has to send refund: false. Refunding the buyer needs a signed-in session, so a token that leaves refund out or sets it to true gets 403 PAT_FORBIDDEN. Receiving a returned gift card needs one too, because it revokes the card. Send asStoreCredit: true to refund the returned value as store credit.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     *
     * `POST /sites/{siteId}/returns/{returnId}/receive`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_receiveReturn
     */
    receiveReturn: async (siteId: string, returnId: string, body?: CommerceReceiveReturnBody, options?: RequestOptions): Promise<ReturnRequest> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/returns/${seg(returnId)}/receive`, body, options }),
    /**
     * Remove a review photo
     *
     * Deletes one photo from a review and frees its space. The review stays. Returns the updated review.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     *
     * `DELETE /sites/{siteId}/reviews/{reviewId}/photos/{photoId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_removeReviewPhoto
     */
    removeReviewPhoto: async (siteId: string, reviewId: string, photoId: string, options?: RequestOptions): Promise<Review> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/reviews/${seg(reviewId)}/photos/${seg(photoId)}`, options }),
    /**
     * Resend download links
     *
     * Emails the buyer of a paid order a new copy of their receipt with fresh download links. The links go only to the buyer; the response says how many were sent and to which address.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /sites/{siteId}/orders/{orderId}/download-links`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_resendDownloadLinks
     */
    resendDownloadLinks: async (siteId: string, orderId: string, options?: RequestOptions): Promise<{ sent: number; buyerEmail: string }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}/download-links`, options }),
    /**
     * Preview a return's refund
     *
     * Shows the amount a return would refund if it were received now, before anything moves.
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     *
     * `GET /sites/{siteId}/returns/{returnId}/refund-preview`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_returnRefundPreview
     */
    previewReturnRefund: async (siteId: string, returnId: string, options?: RequestOptions): Promise<{ amountCents: number; currency: string }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/returns/${seg(returnId)}/refund-preview`, options }),
    /**
     * Sign a customer out of all devices
     *
     * Signs a store customer out on every phone and computer they're signed in on, for example after a lost phone. Returns how many devices were signed out. They can sign in again with a new email link or code. The action is recorded in the site's audit log.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per hour per user.
     *
     * `POST /sites/{siteId}/customers/{customerId}/sessions/revoke-all`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_revokeCustomerSessions
     */
    revokeCustomerSessions: async (siteId: string, customerId: string, options?: RequestOptions): Promise<{ revoked: number }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/customers/${seg(customerId)}/sessions/revoke-all`, options }),
    /**
     * Set fulfillment
     *
     * Marks an order fulfilled or unfulfilled, with an optional tracking number.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 600 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/orders/{orderId}/fulfillment`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_setFulfillment
     */
    setOrderFulfillment: async (siteId: string, orderId: string, body: CommerceSetFulfillmentBody, options?: RequestOptions): Promise<{ ok: boolean; status: FulfillmentStatus }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}/fulfillment`, body, options }),
    /**
     * Set a gift message
     *
     * Sets or clears the gift message on an order.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/orders/{orderId}/gift-message`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_setGiftMessage
     */
    setOrderGiftMessage: async (siteId: string, orderId: string, body?: CommerceSetGiftMessageBody, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}/gift-message`, body, options }),
    /**
     * Cancel an unpaid order
     *
     * Cancels an order that hasn't been paid yet; send status canceled. You can't cancel a paid order this way. Marking an order refunded issues a real refund and needs a signed-in session, so a token gets 403 PAT_FORBIDDEN.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     *
     * `POST /sites/{siteId}/orders/{orderId}/status`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_setOrderStatus
     */
    setOrderStatus: async (siteId: string, orderId: string, body: CommerceSetOrderStatusBody, options?: RequestOptions): Promise<{ ok: boolean; status: OrderStatus }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}/status`, body, options }),
    /**
     * Get a sales summary
     *
     * Returns sales totals for the store. Use ?from= and ?to= to pick the dates. previous holds the gross revenue of the same number of days right before from, and revenueChangePct the change against it (null when there was nothing to compare).
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/store/summary`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_storeSummary
     */
    getStoreSummary: async (siteId: string, query?: { from?: QueryValue; to?: QueryValue }, options?: RequestOptions): Promise<SalesSummary> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/store/summary`, query, options }),
    /**
     * Get subscription numbers
     *
     * Returns subscriber counts by status, new and canceled subscribers in the last 30 days, the 30-day cancellation rate, a 12-month history and revenue for the store's subscription products.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/store/subscriptions/analytics`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_subscriptionAnalytics
     */
    getSubscriptionAnalytics: async (siteId: string, options?: RequestOptions): Promise<SubscriptionAnalytics> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/store/subscriptions/analytics`, options }),
    /**
     * Suggest store units
     *
     * Returns the country the request comes from and the units it suggests for product weights and sizes: imperial for the US, Liberia and Myanmar, metric everywhere else.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/commerce/suggested-units`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_suggestedUnits
     */
    getSuggestedUnits: async (siteId: string, options?: RequestOptions): Promise<{ country: string; units: CommerceUnits }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/commerce/suggested-units`, options }),
    /**
     * Get automatic tax readiness
     *
     * Reports whether the site's payment account is set up for Stripe Tax, what is missing, and how many tax registrations are active.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/commerce/tax-readiness`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_taxReadiness
     */
    getTaxReadiness: async (siteId: string, options?: RequestOptions): Promise<StoreTaxReadiness> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/commerce/tax-readiness`, options }),
    /**
     * Update a collection
     *
     * Replaces a collection's details and posts.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/collections/{collectionId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_updateCollection
     */
    updateCollection: async (siteId: string, collectionId: string, body: CommerceUpdateCollectionBody, options?: RequestOptions): Promise<Collection> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/collections/${seg(collectionId)}`, body, options }),
    /**
     * Update a coupon
     *
     * Replaces a coupon's settings.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 600 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/coupons/{couponId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_updateCoupon
     */
    updateCoupon: async (siteId: string, couponId: string, body: CommerceUpdateCouponBody, options?: RequestOptions): Promise<Coupon> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/coupons/${seg(couponId)}`, body, options }),
    /**
     * Update a customer
     *
     * Changes a customer's tags, price tier or tax exemption.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `PATCH /sites/{siteId}/customers/{customerId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_updateCustomer
     */
    updateCustomer: async (siteId: string, customerId: string, body?: CommerceUpdateCustomerBody, options?: RequestOptions): Promise<Customer> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/customers/${seg(customerId)}`, body, options }),
    /**
     * Update a product
     *
     * Replaces a product, so send the whole product, not only the fields you change. The simplest way is to read it, change it and send it back.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 1200 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/products/{productId}`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_updateProduct
     */
    updateProduct: async (siteId: string, productId: string, body: CommerceUpdateProductBody, options?: RequestOptions): Promise<Product> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/products/${seg(productId)}`, body, options }),
    /**
     * Update a product with a new file
     *
     * Replaces a product and its download file in one multipart request, the same way as Create a product with its file. Use it to turn a physical product digital.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per hour per user.
     *
     * `PUT /sites/{siteId}/products/{productId}/with-download`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_updateProductWithDownload
     */
    updateProductWithDownload: async (siteId: string, productId: string, body: CommerceUpdateProductWithDownloadBody | FormData, options?: RequestOptions): Promise<Product> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/products/${seg(productId)}/with-download`, multipart: body, options }),
    /**
     * Upload a product file
     *
     * Attaches the file buyers download for a digital product, in a multipart field named file.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per hour per user.
     *
     * `POST /sites/{siteId}/products/{productId}/download`
     * @see https://developer.luodastudio.com/api/reference#CommerceController_uploadProductDownload
     */
    uploadProductDownload: async (siteId: string, productId: string, body: CommerceUploadProductDownloadBody | FormData, options?: RequestOptions): Promise<DownloadFileMeta> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/products/${seg(productId)}/download`, multipart: body, options }),
    /**
     * List store payouts
     *
     * Lists payouts from the site's payment account.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/commerce/payouts`
     * @see https://developer.luodastudio.com/api/reference#ConnectController_payouts
     */
    listPayouts: async (siteId: string, options?: RequestOptions): Promise<ConnectPayout[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/commerce/payouts`, options }),
    /**
     * Get payment account status
     *
     * Tells you whether the site's payment account is connected and ready to take payments.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/commerce/connect/status`
     * @see https://developer.luodastudio.com/api/reference#ConnectController_status
     */
    getPaymentsStatus: async (siteId: string, options?: RequestOptions): Promise<ConnectStatus> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/commerce/connect/status`, options }),
    /**
     * Count a customer's passkeys
     *
     * Returns how many passkeys a store customer has added for signing in to the site. A passkey belongs to the address it was made on, so one made on the platform address doesn't work on a custom domain. It never returns key material.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/customers/{customerId}/passkeys`
     * @see https://developer.luodastudio.com/api/reference#CustomerPasskeysController_ownerCount
     */
    countCustomerPasskeys: async (siteId: string, customerId: string, options?: RequestOptions): Promise<{ count: number }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/customers/${seg(customerId)}/passkeys`, options }),
    /**
     * Remove a customer's passkeys
     *
     * Removes every passkey a store customer has added, on every address of the site. Their current sign-ins stay; sign them out of all devices too if the account may be in someone else's hands. They can sign in again with an email code and add a new passkey. The action is recorded in the site's audit log.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 30 requests per hour per user.
     *
     * `DELETE /sites/{siteId}/customers/{customerId}/passkeys`
     * @see https://developer.luodastudio.com/api/reference#CustomerPasskeysController_ownerRemoveAll
     */
    removeCustomerPasskeys: async (siteId: string, customerId: string, options?: RequestOptions): Promise<{ removed: number }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/customers/${seg(customerId)}/passkeys`, options }),
    /**
     * Mark an order ready for pickup
     *
     * Marks a paid pickup order ready and emails the buyer once. Calling it again returns the first readyAt and sends nothing. An order that isn't a paid pickup order still waiting to be picked up gets NOT_PICKUP_READY.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per hour per user.
     *
     * `POST /sites/{siteId}/orders/{orderId}/ready-for-pickup`
     * @see https://developer.luodastudio.com/api/reference#FulfilmentController_readyForPickup
     */
    markReadyForPickup: async (siteId: string, orderId: string, options?: RequestOptions): Promise<{ ok: true; readyAt: string; emailed: boolean }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/orders/${seg(orderId)}/ready-for-pickup`, options }),
    /**
     * Export members
     *
     * Downloads every membership as CSV with email, name, tier, interval, status, started, current_period_end, cancel_at_period_end, gift and pending_change, newest first. Cells that start with = + - or @ are prefixed with an apostrophe so a spreadsheet doesn't run them. Each export is recorded in the site's activity log. A token can download it only if it was created with Include customer and visitor data in exports (the export_personal scope); any other token gets a 403 with the code EXPORT_PERSONAL_REQUIRED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/memberships/export.csv`
     * @see https://developer.luodastudio.com/api/reference#MembersExportController_exportMembers
     */
    exportMembers: async (siteId: string, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/memberships/export.csv`, as: "text", options }),
    /**
     * List members
     *
     * Lists the site's memberships, newest first, as { members, total, limit, offset }. Each member carries the membership's tier, interval and status plus customerId, email and name (email and name are null when the customer was deleted). Filter with ?status=all, active (active and trialing), past_due or canceled; anything else returns 400 with code INVALID_MEMBER_FILTER. Send ?limit= (1 to 100, default 20) and ?offset= to page.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/memberships`
     * @see https://developer.luodastudio.com/api/reference#MembersExportController_listMembers
     */
    listSiteMembers: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue; status?: QueryValue }, options?: RequestOptions): Promise<SiteMembersPage> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/memberships`, query, options }),
    /**
     * Every item from `listSiteMembers`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#MembersExportController_listMembers
     */
    iterateMembers: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue; status?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<SiteMembersPage, { members: unknown }>["members"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/memberships`, query: { ...query, ...page }, options }), { style: "offset", items: "members", pageSize: 100 }, options),
    /**
     * List a customer's memberships
     *
     * Returns a customer's memberships, newest first: tier, billing interval, status, renewal date, a booked plan change if there is one, whether a gift pays for it, and up to 50 history events each, newest first. Plan-change events carry a change object with the tiers before and after. No Stripe ids or amounts are returned.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/customers/{customerId}/subscriptions`
     * @see https://developer.luodastudio.com/api/reference#MembershipChangesController_ownerList
     */
    listCustomerSubscriptions: async (siteId: string, customerId: string, options?: RequestOptions): Promise<{ subscriptions: OwnerMemberSubscription[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/customers/${seg(customerId)}/subscriptions`, options }),
    /**
     * Edit products in bulk
     *
     * Changes up to 200 products in one call. Choose them with ids, or with a filter of status, category and query (title, slug, SKU or category), but not both. op is setStatus (status active or draft), setCategory (category, empty clears it), adjustPrice (priceMode percent with percent from -99 to 1000, or fixed with amountCents to add or take off, and round none, 99 or 00), setCompareAt (compareAtCents, or null to clear), setStock (stock), adjustStock (delta) or delete. Send dryRun true to see the changes without saving them. Each product is changed on its own: updated lists the ids that changed, skipped says why the others didn't (BULK_NO_CHANGE, BULK_SUBSCRIPTION_PRICE, BULK_GIFT_CARD_PRICE, BULK_PRICE_INVALID, BULK_PRICE_COMPARE_AT, BULK_COMPARE_AT_INVALID, BULK_STOCK_UNTRACKED, BULK_STOCK_NEGATIVE, DIGITAL_FILE_REQUIRED or BULK_FAILED), and changes gives each product's before and after value. A variant product's stock changes on every variant, and its variant prices move with the base price. Raising stock from zero emails people waiting for it once. Ids that aren't in the store return 404 with code BULK_UNKNOWN_PRODUCT and nothing changes; more than 200 products returns code BULK_TOO_MANY. You can make 30 calls a minute.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per minute per user.
     *
     * `POST /sites/{siteId}/products/bulk`
     * @see https://developer.luodastudio.com/api/reference#ProductsBulkController_bulkEdit
     */
    bulkEditProducts: async (siteId: string, body: CommerceBulkEditBody, options?: RequestOptions): Promise<BulkProductsResult> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/products/bulk`, body, options }),
    /**
     * Create a retention offer
     *
     * Adds a discount that members see before they cancel a subscription.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/retention-offers`
     * @see https://developer.luodastudio.com/api/reference#RetentionOffersController_create
     */
    createRetentionOffer: async (siteId: string, body: CommerceCreateBody, options?: RequestOptions): Promise<RetentionOffer> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/retention-offers`, body, options }),
    /**
     * List retention offers
     *
     * Lists the discounts offered to members before they cancel a subscription.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/retention-offers`
     * @see https://developer.luodastudio.com/api/reference#RetentionOffersController_list
     */
    listRetentionOffers: async (siteId: string, options?: RequestOptions): Promise<RetentionOffer[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/retention-offers`, options }),
    /**
     * Delete a retention offer
     *
     * Removes a retention offer.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `DELETE /sites/{siteId}/retention-offers/{offerId}`
     * @see https://developer.luodastudio.com/api/reference#RetentionOffersController_remove
     */
    deleteRetentionOffer: async (siteId: string, offerId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/retention-offers/${seg(offerId)}`, options }),
    /**
     * Update a retention offer
     *
     * Replaces a retention offer's settings.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `PUT /sites/{siteId}/retention-offers/{offerId}`
     * @see https://developer.luodastudio.com/api/reference#RetentionOffersController_update
     */
    updateRetentionOffer: async (siteId: string, offerId: string, body: CommerceUpdateBody, options?: RequestOptions): Promise<RetentionOffer> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/retention-offers/${seg(offerId)}`, body, options }),
    /**
     * Count review request emails
     *
     * Returns sent, the number of review request emails the store has sent. Review requests are off until settings.commerce.reviewRequests.enabled is true in the site document; daysAfter (1 to 60, default 7) sets how long after shipping, or after payment for digital orders, each buyer gets their one email for an order.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/review-requests`
     * @see https://developer.luodastudio.com/api/reference#ReviewRequestsController_summary
     */
    getReviewRequestSummary: async (siteId: string, options?: RequestOptions): Promise<{ sent: number }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/review-requests`, options }),
  },
  contacts: {
    /**
     * Add a note about a person
     *
     * Adds a note about one email address. body is required, up to 5,000 characters, and is trimmed. A person can have up to 200 notes (CONTACT_NOTES_LIMIT). It's recorded in the site's activity log without the note's text.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators whose role manages the store or the newsletter (today, the Full access role).
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/contacts/{email}/notes`
     * @see https://developer.luodastudio.com/api/reference#ContactsController_addNote
     */
    addNote: async (siteId: string, email: string, body: ContactsAddNoteBody, options?: RequestOptions): Promise<ContactNote> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/contacts/${seg(email)}/notes`, body, options }),
    /**
     * Delete a note
     *
     * Deletes a note for everyone on the team. Only the author, the site owner and organization admins can delete it. It's recorded in the site's activity log.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators whose role manages the store or the newsletter (today, the Full access role).
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/contacts/{email}/notes/{noteId}`
     * @see https://developer.luodastudio.com/api/reference#ContactsController_deleteNote
     */
    deleteNote: async (siteId: string, email: string, noteId: string, options?: RequestOptions): Promise<{ ok: true }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/contacts/${seg(email)}/notes/${seg(noteId)}`, options }),
    /**
     * List a person's notes
     *
     * Lists your team's notes about one email address, newest first, up to 200. Each note has its author (null once the author's account is gone), createdAt, updatedAt, edited, and canEdit, which is true for the author, the site owner and organization admins. Notes are private to your team: they're included when the person asks for a copy of their data, and deleted when you erase it.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators whose role manages the store or the newsletter (today, the Full access role).
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/contacts/{email}/notes`
     * @see https://developer.luodastudio.com/api/reference#ContactsController_listNotes
     */
    listNotes: async (siteId: string, email: string, options?: RequestOptions): Promise<{ email: string; notes: ContactNote[]; limit: number }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/contacts/${seg(email)}/notes`, options }),
    /**
     * Get a person's timeline
     *
     * Returns what the site holds for one email address, newest first: orders, returns, reviews, comments, form and contact messages, newsletter sign-ups and emails, carts, restock requests, tips, gifts, bookings, event tickets, courses, invoices, quotes, member replies and donations. Put the email in the path, URL-encoded. Each entry has id, at, kind, title, detail and ref, the type and id of the record behind it, or null. limit is 1 to 100 (default 50); pass nextCursor back as cursor for the next page. Only the newest 500 entries are kept, and truncated says when there were more. A cursor the timeline didn't give out returns 400 with code CONTACT_TIMELINE_CURSOR.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators whose role manages the store or the newsletter (today, the Full access role).
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/contacts/{email}/timeline`
     * @see https://developer.luodastudio.com/api/reference#ContactsController_timeline
     */
    getTimeline: async (siteId: string, email: string, query?: { cursor?: QueryValue; limit?: QueryValue }, options?: RequestOptions): Promise<ContactTimelinePage> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/contacts/${seg(email)}/timeline`, query, options }),
    /**
     * Every item from `getTimeline`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#ContactsController_timeline
     */
    iterateTimeline: (siteId: string, email: string, query?: Omit<{ cursor?: QueryValue; limit?: QueryValue }, "cursor" | "limit">, options?: PageOptions): AsyncIterable<Extract<ContactTimelinePage, { entries: unknown }>["entries"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/contacts/${seg(email)}/timeline`, query: { ...query, ...page }, options }), { style: "cursor", items: "entries", pageSize: 100 }, options),
    /**
     * Change a note
     *
     * Replaces a note's text. Only the author, the site owner and organization admins can change a note (CONTACT_NOTE_NOT_YOURS). The email in the path must be the one the note is about.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators whose role manages the store or the newsletter (today, the Full access role).
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/contacts/{email}/notes/{noteId}`
     * @see https://developer.luodastudio.com/api/reference#ContactsController_updateNote
     */
    updateNote: async (siteId: string, email: string, noteId: string, body: ContactsUpdateNoteBody, options?: RequestOptions): Promise<ContactNote> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/contacts/${seg(email)}/notes/${seg(noteId)}`, body, options }),
  },
  courses: {
    /**
     * Add a lesson
     *
     * Makes a page a lesson in one of the course's modules. The page must already be saved in the draft, and from then on Courses decides who can read it. preview true opens it to everyone, and required false leaves it out of completion. A page can be in one course only (COURSE_PAGE_TAKEN), and it can't be the homepage, a course landing page or a page with its own access setting (COURSE_PAGE_HAS_ACCESS: make it public first). A course can have up to 100 lessons (COURSE_LESSON_LIMIT) and a site up to 300 (COURSE_SITE_LESSON_LIMIT). Returns the course.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/courses/{courseId}/lessons`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_addLesson
     */
    addLesson: async (siteId: string, courseId: string, body: CoursesAddLessonBody, options?: RequestOptions): Promise<CourseDetail> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/lessons`, body, options }),
    /**
     * Add a module
     *
     * Adds a module to the end of the course. title is required. dripDays opens the module that many days after each student enrolls, from 0 (open at enrollment, the default) to 365, at midnight in the course time zone. A course can have up to 50 modules. Returns the course.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/courses/{courseId}/modules`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_addModule
     */
    addModule: async (siteId: string, courseId: string, body?: CoursesAddModuleBody, options?: RequestOptions): Promise<CourseDetail> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/modules`, body, options }),
    /**
     * List all students
     *
     * Lists the students of every course on the site, up to 2,000, each with the course, name, email, source (free, tier, purchase or owner), status (active, revoked or refunded), enrolledAt, completedAt, percent, completedLessons, requiredLessons, what they paid, the refund state and entitled, whether they can read the course right now. A tier student whose tier lapsed is active but not entitled.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/courses/students`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_allStudents
     */
    listAllStudents: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue; q?: QueryValue }, options?: RequestOptions): Promise<({ students: CourseStudent[] }) | ({ students: CourseStudent[]; total: number; limit: number; offset: number })> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/courses/students`, query, options }),
    /**
     * Every item from `listAllStudents`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#CoursesController_allStudents
     */
    iterateAllStudents: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue; q?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<({ students: CourseStudent[] }) | ({ students: CourseStudent[]; total: number; limit: number; offset: number }), { students: unknown }>["students"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/courses/students`, query: { ...query, ...page }, options }), { style: "offset", items: "students", pageSize: 100 }, options),
    /**
     * Export all students
     *
     * Downloads the students of every course as CSV with the course, name, email, access, status, enrolled and completed dates, progress, lessons done, lessons, amount paid, currency and amount refunded. A token can download it only if it was created with Include customer and visitor data in exports (the export_personal scope); any other token gets a 403 with the code EXPORT_PERSONAL_REQUIRED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 20 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/courses/students.csv`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_allStudentsCsv
     */
    exportAllStudents: async (siteId: string, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/courses/students.csv`, as: "text", options }),
    /**
     * Create a course
     *
     * Creates a course. title is required. status is draft (the default), published or archived. access is free (the default, sign-in only), tiers, purchase or tiers_or_purchase. tiers needs requiredTierIds, up to 20 membership tier ids, and purchase needs priceCents in the store currency; tiers_or_purchase needs both, and a tier holder is never offered the price. landingPageId is an optional page outside the course. The slug is made from the title when you leave it out. A site can have up to 50 courses (COURSE_LIMIT).
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/courses`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_create
     */
    createCourse: async (siteId: string, body?: CoursesCreateBody, options?: RequestOptions): Promise<CourseDetail> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/courses`, body, options }),
    /**
     * Get a course
     *
     * Returns one course with its modules in order, each with dripDays and its lessons. Each lesson has its pageId, the page's title and slug, preview, required, and missing, which is true when the page is no longer in the draft.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/courses/{courseId}`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_get
     */
    getCourse: async (siteId: string, courseId: string, options?: RequestOptions): Promise<CourseDetail> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}`, options }),
    /**
     * Get course settings
     *
     * Returns the site's course settings: timeZone, the zone drip dates are worked out and shown in; notifyEmail, who hears about new students; and unlockEmails, whether students get an email when a module opens. A site without the Courses app installed returns 404 with code APP_NOT_INSTALLED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/courses/settings`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_getSettings
     */
    getSettings: async (siteId: string, options?: RequestOptions): Promise<CourseSettings> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/courses/settings`, options }),
    /**
     * Give a student access
     *
     * Enrolls someone by email for free, whatever the course's access setting, and sends them the welcome email. They sign in with that email to read it. Someone who is already enrolled and can read the course returns 409 with code COURSE_ALREADY_ENROLLED. It sends course.enrolled with source owner. luodastudio support can't make this call while viewing your site as you. Returns the course's students.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/courses/{courseId}/students`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_grant
     */
    grantAccess: async (siteId: string, courseId: string, body: CoursesGrantBody, options?: RequestOptions): Promise<{ students: CourseStudent[]; enrolmentEmailed?: false }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/students`, body, options }),
    /**
     * List courses
     *
     * Returns the course settings, every course with its status, access, price, module, lesson and student counts, the limits (lessonsPerCourse, lessonsPerSite, siteLessons, and documentBytes against documentLimitBytes, because lessons are pages in the site document), and payments: ready, whether the site can sell courses, and feeBps, the platform fee in hundredths of a percent.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/courses`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_list
     */
    listCourses: async (siteId: string, options?: RequestOptions): Promise<CourseList> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/courses`, options }),
    /**
     * Delete a course
     *
     * Deletes a course nobody has enrolled in. Its lesson pages stay in the site and become public. A course anyone has enrolled in returns 409 with code COURSE_HAS_STUDENTS, so archive it instead.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/courses/{courseId}`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_remove
     */
    deleteCourse: async (siteId: string, courseId: string, options?: RequestOptions): Promise<{ deleted: true }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}`, options }),
    /**
     * Remove a lesson
     *
     * Takes a lesson out of the course. The page stays in the site and becomes public, and progress on it no longer counts. Returns the course.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/courses/{courseId}/lessons/{lessonId}`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_removeLesson
     */
    removeLesson: async (siteId: string, courseId: string, lessonId: string, options?: RequestOptions): Promise<CourseDetail> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/lessons/${seg(lessonId)}`, options }),
    /**
     * Delete a module
     *
     * Deletes an empty module. A module that still has lessons returns 409 with code COURSE_MODULE_NOT_EMPTY, so move or remove them first. Returns the course.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/courses/{courseId}/modules/{moduleId}`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_removeModule
     */
    removeModule: async (siteId: string, courseId: string, moduleId: string, options?: RequestOptions): Promise<CourseDetail> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/modules/${seg(moduleId)}`, options }),
    /**
     * Reorder a course
     *
     * Sets the order of the course's modules and of the lessons in each. List every module once, in order, with every lesson once in lessonIds; a lesson listed under another module moves there. Returns the course.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/courses/{courseId}/order`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_reorder
     */
    reorderCourse: async (siteId: string, courseId: string, body: CoursesReorderBody, options?: RequestOptions): Promise<CourseDetail> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/order`, body, options }),
    /**
     * End a student's access
     *
     * Ends one student's enrollment, so the course's lessons lock for them. Their progress is kept in case you give them access again. Nothing is refunded, so use Refund a student for a bought course. Access that has already ended returns 409 with code COURSE_ACCESS_ENDED. luodastudio support can't make this call while viewing your site as you. Returns the course's students.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/courses/{courseId}/students/{enrolmentId}/revoke`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_revoke
     */
    revokeAccess: async (siteId: string, courseId: string, enrolmentId: string, options?: RequestOptions): Promise<{ students: CourseStudent[] }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/students/${seg(enrolmentId)}/revoke`, options }),
    /**
     * List a course's students
     *
     * Lists one course's students with the same fields as List all students.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/courses/{courseId}/students`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_students
     */
    listStudents: async (siteId: string, courseId: string, query?: { limit?: QueryValue; offset?: QueryValue; q?: QueryValue }, options?: RequestOptions): Promise<({ students: CourseStudent[] }) | ({ students: CourseStudent[]; total: number; limit: number; offset: number })> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/students`, query, options }),
    /**
     * Every item from `listStudents`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#CoursesController_students
     */
    iterateStudents: (siteId: string, courseId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue; q?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<({ students: CourseStudent[] }) | ({ students: CourseStudent[]; total: number; limit: number; offset: number }), { students: unknown }>["students"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/students`, query: { ...query, ...page }, options }), { style: "offset", items: "students", pageSize: 100 }, options),
    /**
     * Export a course's students
     *
     * Downloads one course's students as CSV with the same columns as Export all students. A token can download it only if it was created with Include customer and visitor data in exports (the export_personal scope); any other token gets a 403 with the code EXPORT_PERSONAL_REQUIRED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 20 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/courses/{courseId}/students.csv`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_studentsCsv
     */
    exportStudents: async (siteId: string, courseId: string, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/students.csv`, as: "text", options }),
    /**
     * Update a course
     *
     * Changes any of the course's fields. Changes take effect on the live site straight away, without a publish. Setting access to free or tiers clears the price, and free or purchase clears the tiers. A course with students can't go back to draft (COURSE_HAS_STUDENTS), so archive it instead, which stops new enrollments and keeps current students reading.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/courses/{courseId}`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_update
     */
    updateCourse: async (siteId: string, courseId: string, body?: CoursesUpdateBody, options?: RequestOptions): Promise<CourseDetail> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}`, body, options }),
    /**
     * Update a lesson
     *
     * Moves a lesson to another module of the same course, or changes preview or required. A moved lesson goes to the end of its new module. Returns the course.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/courses/{courseId}/lessons/{lessonId}`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_updateLesson
     */
    updateLesson: async (siteId: string, courseId: string, lessonId: string, body?: CoursesUpdateLessonBody, options?: RequestOptions): Promise<CourseDetail> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/lessons/${seg(lessonId)}`, body, options }),
    /**
     * Update a module
     *
     * Changes a module's title or dripDays. A new dripDays applies to every student at once, because each opening date is worked out from their enrollment date. Returns the course.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/courses/{courseId}/modules/{moduleId}`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_updateModule
     */
    updateModule: async (siteId: string, courseId: string, moduleId: string, body?: CoursesUpdateModuleBody, options?: RequestOptions): Promise<CourseDetail> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/courses/${seg(courseId)}/modules/${seg(moduleId)}`, body, options }),
    /**
     * Update course settings
     *
     * Changes any of timeZone (an IANA zone), notifyEmail and unlockEmails. Fields you leave out keep their current values. notifyEmail must be your own email or a team member's, or empty. Changing the time zone moves every drip date to the new zone's midnight.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 240 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/courses/settings`
     * @see https://developer.luodastudio.com/api/reference#CoursesController_updateSettings
     */
    updateSettings: async (siteId: string, body?: CoursesUpdateSettingsBody, options?: RequestOptions): Promise<CourseSettings> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/courses/settings`, body, options }),
  },
  domains: {
    /**
     * Connect a domain
     *
     * Connects a domain you already own to a site. Point its DNS at luodastudio, then verify it. Custom domains need the Basic or Pro plan; a Starter site gets 403 TIER_REQUIRED.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /sites/{siteId}/domains`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_add
     */
    addDomain: async (siteId: string, body: DomainsAddBody, options?: RequestOptions): Promise<{ domain: { id: string; domain: string; status: string }; instructions: DomainInstructions }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/domains`, body, options }),
    /**
     * Add a DNS record
     *
     * Adds an A, AAAA, CNAME, MX, TXT, SRV or CAA record.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     * Rate limit: 100 requests per hour per user.
     *
     * `POST /sites/{siteId}/domains/{id}/records`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_addRecord
     */
    addDnsRecord: async (siteId: string, id: string, body: DomainsAddRecordBody, options?: RequestOptions): Promise<DnsRecord> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/domains/${seg(id)}/records`, body, options }),
    /**
     * Stop sending from a domain
     *
     * Stops sending from the domain. Campaigns go back to the platform address.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     *
     * `DELETE /sites/{siteId}/domains/{id}/sending`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_disableSending
     */
    disableSendingDomain: async (siteId: string, id: string, options?: RequestOptions): Promise<{ ok: true; status: "off" }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/domains/${seg(id)}/sending`, options }),
    /**
     * Get DNSSEC details
     *
     * Returns the domain's DNSSEC status and any DS record to give your registrar.
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     *
     * `GET /sites/{siteId}/domains/{id}/dnssec`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_dnssec
     */
    getDnssecStatus: async (siteId: string, id: string, options?: RequestOptions): Promise<{ signed: boolean; ds: string[]; note: string }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/domains/${seg(id)}/dnssec`, options }),
    /**
     * List email presets
     *
     * Lists the email providers whose DNS records you can add in one step.
     *
     * Token scope: read.
     *
     * `GET /domains/email-presets`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_emailPresets
     */
    listEmailPresets: async (options?: RequestOptions): Promise<Array<{ id: string; label: string; needsTenant: boolean }>> =>
      t.send({ method: "GET", path: `/domains/email-presets`, options }),
    /**
     * Send email from a domain
     *
     * Sets up a verified domain so newsletters can be sent from it, and returns the DNS records to add.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /sites/{siteId}/domains/{id}/sending`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_enableSending
     */
    enableSendingDomain: async (siteId: string, id: string, options?: RequestOptions): Promise<SendingDomainState> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/domains/${seg(id)}/sending`, options }),
    /**
     * List a site's domains
     *
     * Lists the custom domains connected to a site and their status.
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     *
     * `GET /sites/{siteId}/domains`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_list
     */
    listDomains: async (siteId: string, options?: RequestOptions): Promise<Array<DomainSummary & { certExpiresAt: string | null }>> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/domains`, options }),
    /**
     * List email forwards
     *
     * Lists the addresses on a domain that forward mail to another inbox.
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     *
     * `GET /sites/{siteId}/domains/{id}/email-forwards`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_listForwards
     */
    listEmailForwards: async (siteId: string, id: string, options?: RequestOptions): Promise<EmailForward[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/domains/${seg(id)}/email-forwards`, options }),
    /**
     * List DNS records
     *
     * Lists the DNS records of a domain whose DNS luodastudio hosts.
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     *
     * `GET /sites/{siteId}/domains/{id}/records`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_listRecords
     */
    listDnsRecords: async (siteId: string, id: string, options?: RequestOptions): Promise<{ zoneMode: "external" | "hosted"; records: DnsRecord[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/domains/${seg(id)}/records`, options }),
    /**
     * List registered domains
     *
     * Lists the domains your account bought or transferred in through luodastudio.
     *
     * Token scope: read.
     *
     * `GET /account/registered-domains`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_listRegistered
     */
    listRegisteredDomains: async (options?: RequestOptions): Promise<RegisteredDomain[]> =>
      t.send({ method: "GET", path: `/account/registered-domains`, options }),
    /**
     * Check email sending setup
     *
     * Checks again whether the domain's email sending records are in place.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     * Rate limit: 60 requests per hour per user.
     *
     * `POST /sites/{siteId}/domains/{id}/sending/refresh`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_refreshSending
     */
    refreshSendingDomain: async (siteId: string, id: string, options?: RequestOptions): Promise<SendingDomainState> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/domains/${seg(id)}/sending/refresh`, options }),
    /**
     * Delete a DNS record
     *
     * Removes a DNS record.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     *
     * `DELETE /sites/{siteId}/domains/{id}/records/{recordId}`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_removeRecord
     */
    removeDnsRecord: async (siteId: string, id: string, recordId: string, body?: DomainsRemoveRecordBody, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/domains/${seg(id)}/records/${seg(recordId)}`, body, options }),
    /**
     * Search domain names
     *
     * Checks which domain names are available. Send the name in ?q= and an optional comma separated list of endings in ?tlds=.
     *
     * Token scope: read.
     * Rate limit: 30 requests per hour per user.
     *
     * `GET /domains/search`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_searchDomains
     */
    searchDomains: async (query: { q: QueryValue; tlds?: QueryValue }, options?: RequestOptions): Promise<{ query: string; provider: string; results: DomainAvailability[] }> =>
      t.send({ method: "GET", path: `/domains/search`, query, options }),
    /**
     * Update a DNS record
     *
     * Changes a DNS record.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     * Rate limit: 100 requests per hour per user.
     *
     * `PATCH /sites/{siteId}/domains/{id}/records/{recordId}`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_updateRecord
     */
    updateDnsRecord: async (siteId: string, id: string, recordId: string, body?: DomainsUpdateRecordBody, options?: RequestOptions): Promise<DnsRecord> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/domains/${seg(id)}/records/${seg(recordId)}`, body, options }),
    /**
     * Verify a domain
     *
     * Checks the domain's DNS and finishes connecting it when the records are right.
     *
     * Token scope: write.
     * Who can call it: Only the site owner.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /sites/{siteId}/domains/{id}/verify`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_verify
     */
    verifyDomain: async (siteId: string, id: string, options?: RequestOptions): Promise<{ id: string; domain: string; status: string; certExpiresAt: string | null }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/domains/${seg(id)}/verify`, options }),
    /**
     * Look up a domain
     *
     * Returns public registration details for the domain in ?domain=.
     *
     * Token scope: read.
     * Rate limit: 30 requests per hour per user.
     *
     * `GET /domains/whois`
     * @see https://developer.luodastudio.com/api/reference#DomainsController_whois
     */
    whoisDomain: async (query: { domain: QueryValue }, options?: RequestOptions): Promise<{ domain: string; registration: DomainRegistration | null }> =>
      t.send({ method: "GET", path: `/domains/whois`, query, options }),
  },
  donations: {
    /**
     * Create a donation campaign
     *
     * Adds a campaign with a title, description, an optional goalCents, up to 6 presetAmounts, minCents (the smallest gift), allowRecurring, defaultFrequency (once, month or year), optional startsAt and endsAt, showGoal, showDonorCount, active and sortOrder. Amounts are in minor units of the store currency.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/donations/campaigns`
     * @see https://developer.luodastudio.com/api/reference#DonationsController_createCampaign
     */
    createCampaign: async (siteId: string, body?: DonationsCreateCampaignBody, options?: RequestOptions): Promise<DonationCampaign> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/donations/campaigns`, body, options }),
    /**
     * Delete a donation campaign
     *
     * Removes a campaign that has no gifts. A campaign with gifts returns 409, so switch it off with active false instead.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/donations/campaigns/{campaignId}`
     * @see https://developer.luodastudio.com/api/reference#DonationsController_deleteCampaign
     */
    deleteCampaign: async (siteId: string, campaignId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/donations/campaigns/${seg(campaignId)}`, options }),
    /**
     * Export gifts
     *
     * Downloads paid gifts as CSV, or one campaign's with ?campaignId=, with receipt_number, paid_at, campaign, frequency, donor_name, donor_email, hide_name, gift, fees_covered, total, refunded, currency and message. Each export is recorded in the site's activity log. A token can download it only if it was created with Include customer and visitor data in exports (the export_personal scope); any other token gets a 403 with the code EXPORT_PERSONAL_REQUIRED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/donations/export.csv`
     * @see https://developer.luodastudio.com/api/reference#DonationsController_exportCsv
     */
    exportDonations: async (siteId: string, query?: { campaignId?: QueryValue }, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/donations/export.csv`, query, as: "text", options }),
    /**
     * Get a gift
     *
     * Returns one gift, and the monthly or yearly gift it belongs to when there is one.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/donations/gifts/{donationId}`
     * @see https://developer.luodastudio.com/api/reference#DonationsController_getGift
     */
    getGift: async (siteId: string, donationId: string, options?: RequestOptions): Promise<DonationDetail> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/donations/gifts/${seg(donationId)}`, options }),
    /**
     * List gifts
     *
     * Lists gifts, 50 at a time by default and at most 200 with limit, newest first. Narrow it with campaignId and status (paid, the default, pending or expired). Each gift has its receipt number, campaign, frequency, giftCents, coverCents, totalCents, refundedCents, currency, the donor's name, email, message and hideName, and the refund state. When nextOffset is not null, send it back as offset for the next page.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/donations/gifts`
     * @see https://developer.luodastudio.com/api/reference#DonationsController_listGifts
     */
    listGifts: async (siteId: string, query?: { campaignId?: QueryValue; limit?: QueryValue; offset?: QueryValue; status?: QueryValue }, options?: RequestOptions): Promise<DonationListPage> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/donations/gifts`, query, options }),
    /**
     * List monthly and yearly gifts
     *
     * Lists the site's monthly and yearly gifts with the campaign, interval, amountCents (the gift plus any fee cover), currency, Stripe's status, the donor's name and email, createdAt, canceledAt, cancelledBy and live, whether it still charges.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/donations/recurring`
     * @see https://developer.luodastudio.com/api/reference#DonationsController_listRecurring
     */
    listRecurringDonations: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue }, options?: RequestOptions): Promise<(RecurringDonation[]) | (RecurringDonationsPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/donations/recurring`, query, options }),
    /**
     * Every item from `listRecurringDonations`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#DonationsController_listRecurring
     */
    iterateRecurringDonations: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(RecurringDonation[]) | (RecurringDonationsPage), { recurring: unknown }>["recurring"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/donations/recurring`, query: { ...query, ...page }, options }), { style: "offset", items: "recurring", pageSize: 100 }, options),
    /**
     * Get donations overview
     *
     * Returns the site's donation settings, whether it can take gifts right now (readiness), every campaign with its totals, the number of active monthly or yearly gifts, and the store currency. A site without the Donations app installed returns 404 with code DONATIONS_NOT_INSTALLED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/donations`
     * @see https://developer.luodastudio.com/api/reference#DonationsController_overview
     */
    getOverview: async (siteId: string, options?: RequestOptions): Promise<DonationsOverview> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/donations`, options }),
    /**
     * Update a donation campaign
     *
     * Changes any of a campaign's fields. Fields you leave out keep their current values. Send null for goalCents, startsAt or endsAt to clear it.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/donations/campaigns/{campaignId}`
     * @see https://developer.luodastudio.com/api/reference#DonationsController_updateCampaign
     */
    updateCampaign: async (siteId: string, campaignId: string, body?: DonationsUpdateCampaignBody, options?: RequestOptions): Promise<DonationCampaign> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/donations/campaigns/${seg(campaignId)}`, body, options }),
    /**
     * Update donation settings
     *
     * Changes any of orgName (the name on receipts), notifyEmail, feeCoverEnabled, feeCoverPercentBps, feeCoverFixedCents, recurringIntervals (month, year) and maxGiftCents. Fields you leave out keep their current values. The charity fields (charityMode, charityLegalName, charityCountry, charityRegistration, receiptStatement and charityConfirmed) need the site owner. Registered charity receipts aren't available yet, so charityMode registered returns 409 with code DONATIONS_CHARITY_UNAVAILABLE.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/donations/settings`
     * @see https://developer.luodastudio.com/api/reference#DonationsController_updateSettings
     */
    updateSettings: async (siteId: string, body?: DonationsUpdateSettingsBody, options?: RequestOptions): Promise<DonationSettings> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/donations/settings`, body, options }),
  },
  events: {
    /**
     * Download an event's attendee list
     *
     * Returns a CSV file with one row per ticket: the attendee, ticket type, the last 4 characters of the code, status, check-in time, and the buyer's name, email and phone, order and amount paid. The online link isn't in it. Every download is recorded in the site's activity log. A token can download it only if it was created with Include customer and visitor data in exports (the export_personal scope); any other token gets a 403 with the code EXPORT_PERSONAL_REQUIRED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 20 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/events/{eventId}/attendees.csv`
     * @see https://developer.luodastudio.com/api/reference#EventsController_attendees
     */
    exportAttendees: async (siteId: string, eventId: string, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/attendees.csv`, as: "text", options }),
    /**
     * Preview canceling an event
     *
     * Says what canceling the event would do: orders, how many confirmed orders it would cancel, paidOrders, and refundCents with refund, the total that would be refunded. Nothing changes.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/events/{eventId}/cancel-preview`
     * @see https://developer.luodastudio.com/api/reference#EventsController_cancelPreview
     */
    getCancelPreview: async (siteId: string, eventId: string, options?: RequestOptions): Promise<EventCancelPreview> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/cancel-preview`, options }),
    /**
     * Check a ticket in
     *
     * Checks in one ticket by its code (as scanned from the QR code or typed) or by ticketId, never both. result is checked_in, already_checked_in (nothing changes, and the message says when and by whom), cancelled, other_event, not_found or closed, with a message to show at the door.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 600 requests per minute per user.
     *
     * `POST /sites/{siteId}/events/{eventId}/check-in`
     * @see https://developer.luodastudio.com/api/reference#EventsController_checkIn
     */
    checkInTicket: async (siteId: string, eventId: string, body?: EventsCheckInBody, options?: RequestOptions): Promise<EventCheckInResult> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/check-in`, body, options }),
    /**
     * Create an event
     *
     * Creates a draft event. title, start and end are required; start and end are a date (YYYY-MM-DD) and time (HH:MM) in the event's timeZone, which defaults to the Events settings zone. attendance is in_person (the default), online or mixed. onlineUrl must be https and is never shown on the public page: attendees get it only in their confirmation, reminder and manage page. capacity null means no limit, and salesEnd null means sales end at the start. The slug is made from the title when you leave it out.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/events`
     * @see https://developer.luodastudio.com/api/reference#EventsController_create
     */
    createEvent: async (siteId: string, body?: EventsCreateBody, options?: RequestOptions): Promise<EventDetail> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/events`, body, options }),
    /**
     * Add a ticket type
     *
     * Adds a ticket type to an event. name is required. priceCents 0 makes it free; a paid ticket sells only while the store is on and Stripe is connected. capacity null uses the event's limit, salesStart and salesEnd set its sale window (an early bird is a type whose window closes earlier), and maxPerOrder null uses the per-order setting. Returns the event with its ticket types.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/events/{eventId}/ticket-types`
     * @see https://developer.luodastudio.com/api/reference#EventsController_createType
     */
    createTicketType: async (siteId: string, eventId: string, body?: EventsCreateTypeBody, options?: RequestOptions): Promise<EventDetail> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/ticket-types`, body, options }),
    /**
     * Delete a ticket type
     *
     * Removes a ticket type that isn't on any order. A type on orders, including tickets held while a buyer pays, returns 409 with code EVENT_TICKET_TYPE_IN_USE: set active to false to stop selling it instead. The removable flag on each ticket type says whether it can go.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/events/{eventId}/ticket-types/{typeId}`
     * @see https://developer.luodastudio.com/api/reference#EventsController_deleteType
     */
    deleteTicketType: async (siteId: string, eventId: string, typeId: string, options?: RequestOptions): Promise<EventDetail> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/ticket-types/${seg(typeId)}`, options }),
    /**
     * Get the door list
     *
     * Returns the event's tickets for check-in, sorted by name, with the attendee name, ticket type, last 4 characters of the code, status and check-in time, plus totals and whether check-in is open (from 24 hours before the start until 24 hours after the end). Narrow it with q: part of a name, a full 10-character code or its last 4. Emails aren't included.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 600 requests per minute per user.
     *
     * `GET /sites/{siteId}/events/{eventId}/door`
     * @see https://developer.luodastudio.com/api/reference#EventsController_door
     */
    getDoor: async (siteId: string, eventId: string, query?: { q?: QueryValue }, options?: RequestOptions): Promise<EventDoor> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/door`, query, options }),
    /**
     * Duplicate an event
     *
     * Copies an event and its ticket types into a new draft, with (copy) after the title and -copy after the slug. Orders aren't copied.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/events/{eventId}/duplicate`
     * @see https://developer.luodastudio.com/api/reference#EventsController_duplicate
     */
    duplicateEvent: async (siteId: string, eventId: string, options?: RequestOptions): Promise<EventDetail> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/duplicate`, options }),
    /**
     * Get an event
     *
     * Returns one event with its ticket types, each with its price, limit, sale window, per-order limit, whether it's on sale and how many are sold.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/events/{eventId}`
     * @see https://developer.luodastudio.com/api/reference#EventsController_get
     */
    getEvent: async (siteId: string, eventId: string, options?: RequestOptions): Promise<EventDetail> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/events/${seg(eventId)}`, options }),
    /**
     * Get event settings
     *
     * Returns the site's event settings: timeZone, the default for new events, with timeZoneLabel; notifyEmail; reminderHours (0 means no reminder); paidCancelWindowHours, how many hours before the start buyers can cancel paid tickets online (null means they can't); askAttendeeNames; askPhone; maxTicketsPerOrder; and feed, whether a private calendar link exists.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/events/settings`
     * @see https://developer.luodastudio.com/api/reference#EventsController_getSettings
     */
    getSettings: async (siteId: string, options?: RequestOptions): Promise<EventSettings> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/events/settings`, options }),
    /**
     * List events
     *
     * Lists the site's events with their times in each event's own time zone, place, capacity, status, public url once published, and counts of tickets sold and checked in. Set view to upcoming (the default), past, draft or cancelled. The online link is included, because only the owner and collaborators can read this.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/events`
     * @see https://developer.luodastudio.com/api/reference#EventsController_list
     */
    listEvents: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue; view?: QueryValue }, options?: RequestOptions): Promise<({ events: EventView[] }) | ({ events: EventView[]; total: number; limit: number; offset: number })> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/events`, query, options }),
    /**
     * Every item from `listEvents`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#EventsController_list
     */
    iterateEvents: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue; view?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<({ events: EventView[] }) | ({ events: EventView[]; total: number; limit: number; offset: number }), { events: unknown }>["events"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/events`, query: { ...query, ...page }, options }), { style: "offset", items: "events", pageSize: 100 }, options),
    /**
     * List an event's orders
     *
     * Lists an event's orders with the buyer's name, email and phone, the tickets in each with their type, attendee name and the last 4 characters of their code, the amount paid, and the refund state. Set status to all (the default), confirmed or cancelled. Orders still waiting for payment, or never paid, aren't listed.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/events/{eventId}/orders`
     * @see https://developer.luodastudio.com/api/reference#EventsController_orders
     */
    listOrders: async (siteId: string, eventId: string, query?: { status?: QueryValue }, options?: RequestOptions): Promise<{ orders: EventOrder[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/orders`, query, options }),
    /**
     * Check event payments
     *
     * Says whether the site can sell paid tickets: ready, the reason when it can't (platform_off, store_off, no_account, onboarding or disconnected), and feeBps, the platform fee in hundredths of a percent. Free tickets need none of this.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/events/payments`
     * @see https://developer.luodastudio.com/api/reference#EventsController_payments
     */
    getPayments: async (siteId: string, options?: RequestOptions): Promise<EventPayments> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/events/payments`, options }),
    /**
     * Publish an event
     *
     * Publishes a draft event at /events/<slug>/ on the live site, with its tickets on sale inside their windows. The live site updates without publishing the rest of the draft. A canceled event returns 409.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/events/{eventId}/publish`
     * @see https://developer.luodastudio.com/api/reference#EventsController_publish
     */
    publishEvent: async (siteId: string, eventId: string, options?: RequestOptions): Promise<EventDetail> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/publish`, options }),
    /**
     * Delete an event
     *
     * Deletes an event and its ticket types. An event with any orders returns 409 with code EVENT_HAS_ORDERS, so cancel it instead, which tells everyone and refunds them.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/events/{eventId}`
     * @see https://developer.luodastudio.com/api/reference#EventsController_remove
     */
    deleteEvent: async (siteId: string, eventId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/events/${seg(eventId)}`, options }),
    /**
     * Change a ticket's attendee name
     *
     * Sets the attendee name on one ticket, up to 120 characters. It's recorded in the site's activity log.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/events/{eventId}/tickets/{ticketId}`
     * @see https://developer.luodastudio.com/api/reference#EventsController_renameTicket
     */
    renameTicket: async (siteId: string, eventId: string, ticketId: string, body: EventsRenameTicketBody, options?: RequestOptions): Promise<EventDoorTicket> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/tickets/${seg(ticketId)}`, body, options }),
    /**
     * Undo a check-in
     *
     * Clears a ticket's check-in so it can be checked in again. It's recorded in the site's activity log.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/events/{eventId}/tickets/{ticketId}/undo-check-in`
     * @see https://developer.luodastudio.com/api/reference#EventsController_undoCheckIn
     */
    undoCheckIn: async (siteId: string, eventId: string, ticketId: string, options?: RequestOptions): Promise<EventDoorTicket> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/tickets/${seg(ticketId)}/undo-check-in`, options }),
    /**
     * Unpublish an event
     *
     * Turns a published event back into a draft and takes its page down. An event anyone has registered for returns 409: cancel it instead, so attendees are told and refunded.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/events/{eventId}/unpublish`
     * @see https://developer.luodastudio.com/api/reference#EventsController_unpublish
     */
    unpublishEvent: async (siteId: string, eventId: string, options?: RequestOptions): Promise<EventDetail> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/unpublish`, options }),
    /**
     * Update an event
     *
     * Changes any of the event's fields. A canceled event can't be changed, and once people have tickets its slug can't change. When an event with confirmed orders gets a new time, place or online link, every attendee is emailed the new details with an updated event.ics, and paid attendees can then cancel online for a full refund until the new start.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/events/{eventId}`
     * @see https://developer.luodastudio.com/api/reference#EventsController_update
     */
    updateEvent: async (siteId: string, eventId: string, body?: EventsUpdateBody, options?: RequestOptions): Promise<EventDetail> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/events/${seg(eventId)}`, body, options }),
    /**
     * Update event settings
     *
     * Changes any of the event settings. Fields you leave out keep their current values. reminderHours is 0 to 168, paidCancelWindowHours is 0 to 720 or null, and maxTicketsPerOrder is 1 to 50. A paid order canceled online inside the window is refunded in full.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/events/settings`
     * @see https://developer.luodastudio.com/api/reference#EventsController_updateSettings
     */
    updateSettings: async (siteId: string, body?: EventsUpdateSettingsBody, options?: RequestOptions): Promise<EventSettings> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/events/settings`, body, options }),
    /**
     * Update a ticket type
     *
     * Changes any of a ticket type's fields. Once people have the ticket, its price can't change, so add a new type instead. A limit below the tickets already sold returns 400 and says how many are sold.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/events/{eventId}/ticket-types/{typeId}`
     * @see https://developer.luodastudio.com/api/reference#EventsController_updateType
     */
    updateTicketType: async (siteId: string, eventId: string, typeId: string, body?: EventsUpdateTypeBody, options?: RequestOptions): Promise<EventDetail> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/events/${seg(eventId)}/ticket-types/${seg(typeId)}`, body, options }),
  },
  forms: {
    /**
     * Download a form upload
     *
     * Downloads one file a visitor attached to a form submission, always as an attachment. Unknown, expired or other sites' files answer 404, as does a request without access. Files are deleted 180 days after upload.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/form-uploads/{fileId}`
     * @see https://developer.luodastudio.com/api/reference#FormUploadsController_download
     */
    downloadUpload: async (siteId: string, fileId: string, options?: RequestOptions): Promise<Blob> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/form-uploads/${seg(fileId)}`, as: "blob", options }),
    /**
     * Form upload storage
     *
     * Shows how much of the site's 1 GB of form upload storage is in use, in bytes.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/form-uploads/usage`
     * @see https://developer.luodastudio.com/api/reference#FormUploadsController_usage
     */
    getUploadUsage: async (siteId: string, options?: RequestOptions): Promise<{ usedBytes: number; capBytes: number }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/form-uploads/usage`, options }),
  },
  globalBlocks: {
    /**
     * Create a global block
     *
     * Adds a global block.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 600 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/global-blocks`
     * @see https://developer.luodastudio.com/api/reference#GlobalBlocksController_create
     */
    createGlobalBlock: async (siteId: string, body?: GlobalBlocksCreateBody, options?: RequestOptions): Promise<unknown> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/global-blocks`, body, options }),
    /**
     * Get a global block
     *
     * Returns one global block.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     *
     * `GET /sites/{siteId}/global-blocks/{id}`
     * @see https://developer.luodastudio.com/api/reference#GlobalBlocksController_get
     */
    getGlobalBlock: async (siteId: string, id: string, options?: RequestOptions): Promise<unknown> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/global-blocks/${seg(id)}`, options }),
    /**
     * List global blocks
     *
     * Lists the site's global blocks: sections that many pages can share, so one edit changes every page that uses them.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/global-blocks`
     * @see https://developer.luodastudio.com/api/reference#GlobalBlocksController_list
     */
    listGlobalBlocks: async (siteId: string, options?: RequestOptions): Promise<unknown[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/global-blocks`, options }),
    /**
     * Delete a global block
     *
     * Removes a global block.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     *
     * `DELETE /sites/{siteId}/global-blocks/{id}`
     * @see https://developer.luodastudio.com/api/reference#GlobalBlocksController_remove
     */
    deleteGlobalBlock: async (siteId: string, id: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/global-blocks/${seg(id)}`, options }),
    /**
     * Update a global block
     *
     * Changes a global block on every page that uses it. Visitors see the change after the next publish.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 600 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/global-blocks/{id}`
     * @see https://developer.luodastudio.com/api/reference#GlobalBlocksController_update
     */
    updateGlobalBlock: async (siteId: string, id: string, body?: GlobalBlocksUpdateBody, options?: RequestOptions): Promise<unknown> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/global-blocks/${seg(id)}`, body, options }),
  },
  invoicing: {
    /**
     * Create a draft invoice
     *
     * Adds a draft. Send the customer (name, email, company, address, taxId) and lines, each a description, qtyMilli (the quantity times 1,000, so 1.5 hours is 1500), unitCents and an optional taxRateId from the settings. Totals are worked out on the server and never taken from the request. Dates are YYYY-MM-DD; leave dueDate out to use termsDays from the issue date.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/invoices`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_createInvoice
     */
    createInvoice: async (siteId: string, body?: InvoicingCreateInvoiceBody, options?: RequestOptions): Promise<Invoice> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/invoices`, body, options }),
    /**
     * Create a payment link
     *
     * Adds a payment link. Send a title and either amountMode fixed with amountCents, or amountMode custom (the payer chooses) with an optional minCents and suggestedCents. No amount can be below 1.00 or what Stripe can charge in the store currency. The slug defaults to 8 random characters. Payments through a link are store orders with channel pay_link.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/pay-links`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_createPayLink
     */
    createPayLink: async (siteId: string, body?: InvoicingCreatePayLinkBody, options?: RequestOptions): Promise<PayLink> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/pay-links`, body, options }),
    /**
     * Create a draft quote
     *
     * Adds a draft quote, with the same customer and line fields as an invoice and an optional validUntil date.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/quotes`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_createQuote
     */
    createQuote: async (siteId: string, body?: InvoicingCreateQuoteBody, options?: RequestOptions): Promise<Quote> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/quotes`, body, options }),
    /**
     * Create a recurring invoice
     *
     * Adds a schedule that makes an invoice every period from startDate (today or later). The customer needs an email. endMode is never, count (with endCount) or date (with endDate). With autoSend true each invoice is emailed with a pay button; nothing is ever charged without the customer paying. A day of the month that doesn't exist uses the month's last day.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/schedules`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_createSchedule
     */
    createSchedule: async (siteId: string, body?: InvoicingCreateScheduleBody, options?: RequestOptions): Promise<InvoiceSchedule> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/schedules`, body, options }),
    /**
     * Delete a draft invoice
     *
     * Deletes a draft. Numbers are only given when an invoice is sent, so this leaves no gap. A sent invoice returns 409.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/invoicing/invoices/{invoiceId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_deleteInvoice
     */
    deleteInvoice: async (siteId: string, invoiceId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/invoicing/invoices/${seg(invoiceId)}`, options }),
    /**
     * Delete a payment link
     *
     * Deletes a link that never took a payment. A link with payments returns 409, so turn it off with active false instead.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/invoicing/pay-links/{linkId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_deletePayLink
     */
    deletePayLink: async (siteId: string, linkId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/invoicing/pay-links/${seg(linkId)}`, options }),
    /**
     * Delete a draft quote
     *
     * Deletes a draft quote. A sent quote returns 409, so void it instead.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/invoicing/quotes/{quoteId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_deleteQuote
     */
    deleteQuote: async (siteId: string, quoteId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/invoicing/quotes/${seg(quoteId)}`, options }),
    /**
     * Delete a recurring invoice
     *
     * Deletes a paused or ended schedule. Invoices it already made are kept. An active schedule returns 409, so pause it first.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `DELETE /sites/{siteId}/invoicing/schedules/{scheduleId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_deleteSchedule
     */
    deleteSchedule: async (siteId: string, scheduleId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/invoicing/schedules/${seg(scheduleId)}`, options }),
    /**
     * Duplicate an invoice
     *
     * Makes a new draft with the same customer and lines as any invoice.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/invoices/{invoiceId}/duplicate`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_duplicateInvoice
     */
    duplicateInvoice: async (siteId: string, invoiceId: string, options?: RequestOptions): Promise<Invoice> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/invoices/${seg(invoiceId)}/duplicate`, options }),
    /**
     * Get an invoice
     *
     * Returns one invoice with its payments, online and recorded by hand, and their refund state.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing/invoices/{invoiceId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_getInvoice
     */
    getInvoice: async (siteId: string, invoiceId: string, options?: RequestOptions): Promise<Invoice> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/invoices/${seg(invoiceId)}`, options }),
    /**
     * Get a payment link
     *
     * Returns one payment link.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing/pay-links/{linkId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_getPayLink
     */
    getPayLink: async (siteId: string, linkId: string, options?: RequestOptions): Promise<PayLink> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/pay-links/${seg(linkId)}`, options }),
    /**
     * Get a quote
     *
     * Returns one quote.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing/quotes/{quoteId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_getQuote
     */
    getQuote: async (siteId: string, quoteId: string, options?: RequestOptions): Promise<Quote> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/quotes/${seg(quoteId)}`, options }),
    /**
     * Get a recurring invoice
     *
     * Returns one schedule.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing/schedules/{scheduleId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_getSchedule
     */
    getSchedule: async (siteId: string, scheduleId: string, options?: RequestOptions): Promise<InvoiceSchedule> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/schedules/${seg(scheduleId)}`, options }),
    /**
     * Get invoice settings
     *
     * Returns the seller details printed on invoices and quotes (businessName, address, taxIdLabel, taxId, email, phone), documentTitle, defaultTermsDays, footer, the invoice and quote number formats and the next numbers, taxRates, pricesIncludeTax, timeZone, reminders and notifyEmail.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing/settings`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_getSettings
     */
    getSettings: async (siteId: string, options?: RequestOptions): Promise<InvoiceSettings> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/settings`, options }),
    /**
     * List invoices
     *
     * Lists invoices, newest first, up to 500. Narrow it with status (draft, open, paid or void) and scheduleId. Each invoice has its number (null for a draft), state (draft, open, overdue, partly_paid, paid or void), the customer, lines, taxBreakdown, subtotalCents, taxCents, totalCents, paidCents, refundedCents, balanceCents, the dates, and url, the customer's link to the invoice page.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing/invoices`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_listInvoices
     */
    listInvoices: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue; scheduleId?: QueryValue; status?: QueryValue; withTotal?: QueryValue }, options?: RequestOptions): Promise<(Invoice[]) | (InvoicesPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/invoices`, query, options }),
    /**
     * Every item from `listInvoices`, fetched page by page.
     *
     * Pages of 500 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_listInvoices
     */
    iterateInvoices: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue; scheduleId?: QueryValue; status?: QueryValue; withTotal?: QueryValue }, "limit" | "offset" | "withTotal">, options?: PageOptions): AsyncIterable<Extract<(Invoice[]) | (InvoicesPage), readonly unknown[]>[number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/invoices`, query: { ...query, ...page }, options }), { style: "offset", items: null, pageSize: 500 }, options),
    /**
     * List payment links
     *
     * Lists the site's payment links, newest first. Each has its slug, url (on the site's own domain), title, amountMode (fixed or custom), amountCents or minCents and suggestedCents, the quantity, phone and question options, maxPayments, paymentsCount, expiresAt, active, and open with closedReason (off, expired or limit) when it isn't taking payments.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing/pay-links`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_listPayLinks
     */
    listPayLinks: async (siteId: string, options?: RequestOptions): Promise<PayLink[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/pay-links`, options }),
    /**
     * List quotes
     *
     * Lists quotes, newest first. Each has its number, state (draft, sent, accepted, declined, void or expired), the customer, lines and totals, validUntil, who accepted it and when, and invoiceId, the draft invoice an accepted quote became.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing/quotes`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_listQuotes
     */
    listQuotes: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue }, options?: RequestOptions): Promise<(Quote[]) | (QuotesPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/quotes`, query, options }),
    /**
     * Every item from `listQuotes`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_listQuotes
     */
    iterateQuotes: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(Quote[]) | (QuotesPage), { quotes: unknown }>["quotes"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/quotes`, query: { ...query, ...page }, options }), { style: "offset", items: "quotes", pageSize: 100 }, options),
    /**
     * List recurring invoices
     *
     * Lists recurring invoice schedules with the customer and lines (template), frequency (week, month, quarter or year), nextIssueDate, how they end, issuedCount, autoSend and status (active, paused or ended).
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing/schedules`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_listSchedules
     */
    listSchedules: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue }, options?: RequestOptions): Promise<(InvoiceSchedule[]) | (InvoiceSchedulesPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/schedules`, query, options }),
    /**
     * Every item from `listSchedules`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_listSchedules
     */
    iterateSchedules: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(InvoiceSchedule[]) | (InvoiceSchedulesPage), { schedules: unknown }>["schedules"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/schedules`, query: { ...query, ...page }, options }), { style: "offset", items: "schedules", pageSize: 100 }, options),
    /**
     * Get the Pay links & invoices overview
     *
     * Returns the invoice settings, whether the site can take payments right now (readiness, with the platform fee in feeBps), the store currency, and counts of draft, open and overdue invoices with the total still due. A site without the Pay links & invoices app installed returns 404 with code APP_NOT_INSTALLED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_overview
     */
    getOverview: async (siteId: string, options?: RequestOptions): Promise<InvoicingOverview> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing`, options }),
    /**
     * Pause a recurring invoice
     *
     * Stops a schedule making invoices until it is resumed.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/schedules/{scheduleId}/pause`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_pauseSchedule
     */
    pauseSchedule: async (siteId: string, scheduleId: string, options?: RequestOptions): Promise<InvoiceSchedule> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/schedules/${seg(scheduleId)}/pause`, options }),
    /**
     * List a payment link's payments
     *
     * Lists the orders paid through one link, newest first, up to 200.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing/pay-links/{linkId}/orders`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_payLinkOrders
     */
    listPayLinkOrders: async (siteId: string, linkId: string, options?: RequestOptions): Promise<Order[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/pay-links/${seg(linkId)}/orders`, options }),
    /**
     * Print an invoice
     *
     * Returns the invoice as a printable HTML page, drafts included.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/invoicing/invoices/{invoiceId}/print`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_printInvoice
     */
    printInvoice: async (siteId: string, invoiceId: string, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/invoicing/invoices/${seg(invoiceId)}/print`, as: "text", options }),
    /**
     * Record a payment
     *
     * Records money received outside Stripe on an open invoice: amountCents (up to what is still due), method (cash, bank_transfer, cheque or other), an optional paidOn date and note. Anything less than the balance leaves the invoice partly paid. When the balance reaches 0 the invoice is paid and the invoice.paid webhook is sent.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/invoices/{invoiceId}/payments`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_recordPayment
     */
    recordPayment: async (siteId: string, invoiceId: string, body: InvoicingRecordPaymentBody, options?: RequestOptions): Promise<Invoice> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/invoices/${seg(invoiceId)}/payments`, body, options }),
    /**
     * Send a payment reminder
     *
     * Emails a reminder for an open invoice now. You can send one reminder a day per invoice, and a second returns 429 with code INVOICE_REMINDED_TODAY.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/invoices/{invoiceId}/remind`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_remindInvoice
     */
    remindInvoice: async (siteId: string, invoiceId: string, options?: RequestOptions): Promise<{ emailed: boolean }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/invoices/${seg(invoiceId)}/remind`, options }),
    /**
     * Email an invoice again
     *
     * Emails the customer the link to a sent invoice again. Returns emailed false when the address is suppressed. A second resend within 5 minutes returns 429 with code INVOICE_EMAIL_RECENTLY_SENT.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/invoices/{invoiceId}/resend`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_resendInvoice
     */
    resendInvoice: async (siteId: string, invoiceId: string, options?: RequestOptions): Promise<{ emailed: boolean }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/invoices/${seg(invoiceId)}/resend`, options }),
    /**
     * Email a quote again
     *
     * Emails the customer the link to a sent quote that hasn't been answered. A second resend within 5 minutes returns 429 with code INVOICE_EMAIL_RECENTLY_SENT.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/quotes/{quoteId}/resend`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_resendQuote
     */
    resendQuote: async (siteId: string, quoteId: string, options?: RequestOptions): Promise<{ emailed: boolean }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/quotes/${seg(quoteId)}/resend`, options }),
    /**
     * Resume a recurring invoice
     *
     * Starts a paused schedule again. Periods missed while it was paused are skipped, not sent late.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/schedules/{scheduleId}/resume`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_resumeSchedule
     */
    resumeSchedule: async (siteId: string, scheduleId: string, options?: RequestOptions): Promise<InvoiceSchedule> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/schedules/${seg(scheduleId)}/resume`, options }),
    /**
     * Send an invoice
     *
     * Gives a draft the next invoice number, sets its issue and due dates, and emails the customer a link to view and pay it on the site's own domain. It sends the invoice.sent webhook. The customer needs a name and an email, and the total must be more than 0.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/invoices/{invoiceId}/send`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_sendInvoice
     */
    sendInvoice: async (siteId: string, invoiceId: string, options?: RequestOptions): Promise<Invoice> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/invoices/${seg(invoiceId)}/send`, options }),
    /**
     * Send a quote
     *
     * Gives a draft the next quote number and emails the customer a link to accept or decline it. validUntil defaults to 30 days after the quote date. Accepting turns it into a draft invoice and sends the quote.accepted webhook; declining sends quote.declined.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/quotes/{quoteId}/send`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_sendQuote
     */
    sendQuote: async (siteId: string, quoteId: string, options?: RequestOptions): Promise<Quote> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/quotes/${seg(quoteId)}/send`, options }),
    /**
     * Update a draft invoice
     *
     * Changes a draft. A sent invoice can't be edited and returns 409, so void it and duplicate it instead.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/invoicing/invoices/{invoiceId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_updateInvoice
     */
    updateInvoice: async (siteId: string, invoiceId: string, body?: InvoicingUpdateInvoiceBody, options?: RequestOptions): Promise<Invoice> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/invoicing/invoices/${seg(invoiceId)}`, body, options }),
    /**
     * Update a payment link
     *
     * Changes any of a link's fields. Send active false to stop new payments at once; payers already on the Stripe page can still finish. Once a link has taken a payment its amount can't change, and changing it returns 409.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/invoicing/pay-links/{linkId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_updatePayLink
     */
    updatePayLink: async (siteId: string, linkId: string, body?: InvoicingUpdatePayLinkBody, options?: RequestOptions): Promise<PayLink> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/invoicing/pay-links/${seg(linkId)}`, body, options }),
    /**
     * Update a draft quote
     *
     * Changes a draft quote. A sent quote returns 409.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/invoicing/quotes/{quoteId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_updateQuote
     */
    updateQuote: async (siteId: string, quoteId: string, body?: InvoicingUpdateQuoteBody, options?: RequestOptions): Promise<Quote> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/invoicing/quotes/${seg(quoteId)}`, body, options }),
    /**
     * Update a recurring invoice
     *
     * Changes a schedule's customer, lines or timing. The start date can't change once it has issued an invoice. An ended schedule returns 409.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PATCH /sites/{siteId}/invoicing/schedules/{scheduleId}`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_updateSchedule
     */
    updateSchedule: async (siteId: string, scheduleId: string, body?: InvoicingUpdateScheduleBody, options?: RequestOptions): Promise<InvoiceSchedule> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/invoicing/schedules/${seg(scheduleId)}`, body, options }),
    /**
     * Update invoice settings
     *
     * Changes any of the settings. Fields you leave out keep their current values. taxRates replaces the whole list, up to 20 rates, each a name and percentMilli (the percent times 1,000, so 20% is 20000); send a rate's id to keep it. Number formats need {seq} or {seq4}, and can use {yyyy}, {yy}, {mm} and {dd}. defaultTermsDays is one of 0, 7, 14, 30, 45, 60 or 90. reminders turns each email on or off: before (3 days before the due date), due, after7 and after14.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `PUT /sites/{siteId}/invoicing/settings`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_updateSettings
     */
    updateSettings: async (siteId: string, body?: InvoicingUpdateSettingsBody, options?: RequestOptions): Promise<InvoiceSettings> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/invoicing/settings`, body, options }),
    /**
     * Void an invoice
     *
     * Voids an open invoice, with an optional reason. The number is kept, the pay button disappears and reminders stop. A paid invoice can't be voided and returns 409, so refund it instead. It sends the invoice.voided webhook.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/invoices/{invoiceId}/void`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_voidInvoice
     */
    voidInvoice: async (siteId: string, invoiceId: string, body?: InvoicingVoidInvoiceBody, options?: RequestOptions): Promise<Invoice> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/invoices/${seg(invoiceId)}/void`, body, options }),
    /**
     * Void a quote
     *
     * Withdraws a sent or declined quote, so it can no longer be accepted. An accepted quote returns 409.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 120 requests per 10 minutes per user.
     *
     * `POST /sites/{siteId}/invoicing/quotes/{quoteId}/void`
     * @see https://developer.luodastudio.com/api/reference#InvoicingController_voidQuote
     */
    voidQuote: async (siteId: string, quoteId: string, options?: RequestOptions): Promise<Quote> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/invoicing/quotes/${seg(quoteId)}/void`, options }),
  },
  loyalty: {
    /**
     * Get a customer's loyalty points
     *
     * Returns one customer's points that can be used now, points on hold, lifetime points, when held points next become available, expiresOn (the last day, as YYYY-MM-DD, before the usable points expire if the customer doesn't earn or redeem, or null when points don't expire), expiryWarnedAt (when the expiry email went out for that date, or null), what the usable points are worth, and up to 200 history entries, newest first, each with its kind (earn, release, redeem, clawback, expire, adjust or erased), the change to usable and held points, and the order, refund or reason it came from.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/loyalty/customers/{customerId}`
     * @see https://developer.luodastudio.com/api/reference#LoyaltyController_customer
     */
    getCustomerLoyalty: async (siteId: string, customerId: string, options?: RequestOptions): Promise<LoyaltyCustomer> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/loyalty/customers/${seg(customerId)}`, options }),
    /**
     * Get the loyalty points settings
     *
     * Returns the points earned per 1 spent, the points needed for 1 off, the reward amounts in cents, the hold in days before earned points can be used, the expiry choice (null for never, or 6, 12 or 24 months), expiryEnforced (always true: with a period set, a customer who goes that long without earning or redeeming loses their usable points, after a warning email at least 30 days before), the terms shown to customers, who accepted responsibility for compliance and when, and the store currency. The Loyalty points app must be installed and the store turned on.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/loyalty/settings`
     * @see https://developer.luodastudio.com/api/reference#LoyaltyController_getSettings
     */
    getSettings: async (siteId: string, options?: RequestOptions): Promise<LoyaltySettings> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/loyalty/settings`, options }),
    /**
     * Get the loyalty points report
     *
     * Returns what customers hold now and what it is worth in cents at the current redeem rate, the store credit issued from points so far, and one row per month, newest first, from the first month with points to this month: points earned, released from hold, turned into store credit, taken back after refunds, expired, added and taken off by the store, and erased, the store credit issued that month, and the usable and held points at the month's end with their value at today's rate. Months are calendar months in UTC.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per minute per user.
     *
     * `GET /sites/{siteId}/loyalty/report`
     * @see https://developer.luodastudio.com/api/reference#LoyaltyController_report
     */
    getReport: async (siteId: string, options?: RequestOptions): Promise<LoyaltyReport> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/loyalty/report`, options }),
    /**
     * Download the loyalty points report
     *
     * Downloads the loyalty points report as CSV with one row per month, oldest first, and the same columns as the JSON report. Money columns are in the store currency, with two decimals except for zero-decimal currencies.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per minute per user.
     *
     * `GET /sites/{siteId}/loyalty/report.csv`
     * @see https://developer.luodastudio.com/api/reference#LoyaltyController_reportCsv
     */
    exportReport: async (siteId: string, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/loyalty/report.csv`, as: "text", options }),
    /**
     * Get what the loyalty points are worth
     *
     * Returns how many customers hold points, the points they can use now and the points still on hold, and what each total is worth in cents at the current redeem rate. Balances below zero after a refund count as zero.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/loyalty/summary`
     * @see https://developer.luodastudio.com/api/reference#LoyaltyController_summary
     */
    getSummary: async (siteId: string, options?: RequestOptions): Promise<LoyaltySummary> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/loyalty/summary`, options }),
  },
  marketplace: {
    /**
     * List your purchases
     *
     * Lists the paid themes and plugins your account owns.
     *
     * Token scope: read.
     *
     * `GET /marketplace/entitlements`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceMonetizationController_entitlements
     */
    listMyEntitlements: async (options?: RequestOptions): Promise<Array<{ id: string; kind: "plugin" | "theme"; refId: string; licenseKey: string; status: string; pricePaidCents: number; currency: string; createdAt: string }>> =>
      t.send({ method: "GET", path: `/marketplace/entitlements`, options }),
    /**
     * List your payouts
     *
     * Lists payouts for the themes and plugins you sell.
     *
     * Token scope: read.
     *
     * `GET /marketplace/payouts/list`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceMonetizationController_payouts
     */
    listPayouts: async (options?: RequestOptions): Promise<Array<{ id: string; amountCents: number; currency: string; status: string; arrivalDate: string; createdAt: string }>> =>
      t.send({ method: "GET", path: `/marketplace/payouts/list`, options }),
    /**
     * Get plugin numbers
     *
     * Returns install, update and uninstall counts, revenue after the platform fee, and ratings for each plugin you publish.
     *
     * Token scope: read.
     *
     * `GET /plugins/mine/analytics`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceMonetizationController_pluginAnalytics
     */
    getPluginAnalytics: async (options?: RequestOptions): Promise<MarketplaceAuthorAnalytics[]> =>
      t.send({ method: "GET", path: `/plugins/mine/analytics`, options }),
    /**
     * Set a plugin's price
     *
     * Sets your plugin listing to free or a one-time price of at least 50 cents. You can't set a price while paid listings are switched off or before your payout account is ready.
     *
     * Token scope: write.
     *
     * `POST /plugins/{pluginId}/pricing`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceMonetizationController_pricePlugin
     */
    setPluginPricing: async (pluginId: string, body: MarketplacePricePluginBody, options?: RequestOptions): Promise<MarketplaceListing> =>
      t.send({ method: "POST", path: `/plugins/${seg(pluginId)}/pricing`, body, options }),
    /**
     * Set a theme's price
     *
     * Sets your theme listing to free or a one-time price of at least 50 cents. You can't set a price while paid listings are switched off or before your payout account is ready.
     *
     * Token scope: write.
     *
     * `POST /themes/{slug}/pricing`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceMonetizationController_priceTheme
     */
    setThemePricing: async (slug: string, body: MarketplacePriceThemeBody, options?: RequestOptions): Promise<MarketplaceListing> =>
      t.send({ method: "POST", path: `/themes/${seg(slug)}/pricing`, body, options }),
    /**
     * Check payout setup
     *
     * Tells you whether your payout account for marketplace sales is ready.
     *
     * Token scope: read.
     *
     * `GET /marketplace/payouts/status`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceMonetizationController_status
     */
    getPayoutStatus: async (options?: RequestOptions): Promise<{ connected: boolean; chargesEnabled: boolean; payoutsEnabled: boolean; detailsSubmitted: boolean; accountRef: string | null; supportedCountries: string[] }> =>
      t.send({ method: "GET", path: `/marketplace/payouts/status`, options }),
    /**
     * Get theme numbers
     *
     * Returns install counts, revenue after the platform fee, and ratings for each theme you publish. Theme uninstalls aren't counted.
     *
     * Token scope: read.
     *
     * `GET /themes/mine/analytics`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceMonetizationController_themeAnalytics
     */
    getThemeAnalytics: async (options?: RequestOptions): Promise<MarketplaceAuthorAnalytics[]> =>
      t.send({ method: "GET", path: `/themes/mine/analytics`, options }),
    /**
     * List your sites using a listing
     *
     * Returns the sites you own where a plugin is active or a theme is applied, with the version each one runs.
     *
     * Token scope: read.
     *
     * `GET /marketplace/{kind}/{refId}/installed`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceReviewsController_installedSites
     */
    listInstalledSites: async (kind: string, refId: string, options?: RequestOptions): Promise<{ sites: Array<{ siteId: string; name: string; version: string }> }> =>
      t.send({ method: "GET", path: `/marketplace/${seg(kind)}/${seg(refId)}/installed`, options }),
    /**
     * Check if you can review a plugin
     *
     * Tells you whether you can review a plugin: it must be active on one of your own sites, and you can review it once.
     *
     * Token scope: read.
     *
     * `GET /plugins/{pluginId}/reviews/eligibility`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceReviewsController_pluginReviewEligibility
     */
    getPluginReviewEligibility: async (pluginId: string, options?: RequestOptions): Promise<{ canReview: boolean; reason: "eligible" | "not_installed" | "already_reviewed" }> =>
      t.send({ method: "GET", path: `/plugins/${seg(pluginId)}/reviews/eligibility`, options }),
    /**
     * Reply to a review
     *
     * Posts your reply, as the author, to a review of your theme or plugin.
     *
     * Token scope: write.
     * Rate limit: 60 requests per hour per user.
     *
     * `POST /marketplace/reviews/{reviewId}/reply`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceReviewsController_reply
     */
    replyToReview: async (reviewId: string, body: MarketplaceReplyBody, options?: RequestOptions): Promise<PublicMarketplaceReview> =>
      t.send({ method: "POST", path: `/marketplace/reviews/${seg(reviewId)}/reply`, body, options }),
    /**
     * Report a review
     *
     * Flags a review for the luodastudio team to check.
     *
     * Token scope: write.
     * Rate limit: 30 requests per hour per user.
     *
     * `POST /marketplace/reviews/{reviewId}/report`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceReviewsController_report
     */
    reportReview: async (reviewId: string, body?: MarketplaceReportBody, options?: RequestOptions): Promise<{ ok: true }> =>
      t.send({ method: "POST", path: `/marketplace/reviews/${seg(reviewId)}/report`, body, options }),
    /**
     * Review a plugin
     *
     * Posts a star rating and review of a plugin you have installed. Each account can review a plugin once.
     *
     * Token scope: write.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /plugins/{pluginId}/reviews`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceReviewsController_reviewPlugin
     */
    reviewPlugin: async (pluginId: string, body: MarketplaceReviewPluginBody, options?: RequestOptions): Promise<PublicMarketplaceReview> =>
      t.send({ method: "POST", path: `/plugins/${seg(pluginId)}/reviews`, body, options }),
    /**
     * Review a theme
     *
     * Posts a star rating and review of a theme you have installed. Each account can review a theme once.
     *
     * Token scope: write.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /themes/{slug}/reviews`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceReviewsController_reviewTheme
     */
    reviewTheme: async (slug: string, body: MarketplaceReviewThemeBody, options?: RequestOptions): Promise<PublicMarketplaceReview> =>
      t.send({ method: "POST", path: `/themes/${seg(slug)}/reviews`, body, options }),
    /**
     * Check if you can review a theme
     *
     * Tells you whether you can review a theme: it must be applied to one of your own sites, and you can review it once.
     *
     * Token scope: read.
     *
     * `GET /themes/{slug}/reviews/eligibility`
     * @see https://developer.luodastudio.com/api/reference#MarketplaceReviewsController_themeReviewEligibility
     */
    getThemeReviewEligibility: async (slug: string, options?: RequestOptions): Promise<{ canReview: boolean; reason: "eligible" | "not_installed" | "already_reviewed" }> =>
      t.send({ method: "GET", path: `/themes/${seg(slug)}/reviews/eligibility`, options }),
  },
  media: {
    /**
     * Crop an image
     *
     * Crops an image to the rectangle you send in pixels: left, top, width and height.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 120 requests per hour per user.
     *
     * `POST /sites/{siteId}/media/{mediaId}/crop`
     * @see https://developer.luodastudio.com/api/reference#MediaController_crop
     */
    crop: async (siteId: string, mediaId: string, body?: MediaCropBody, options?: RequestOptions): Promise<MediaItem> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/media/${seg(mediaId)}/crop`, body, options }),
    /**
     * Get a media viewing grant
     *
     * Returns a short-lived signed path for loading this site's media from the platform while the site is in maintenance or behind a site password. It lasts one to two hours. Public sites don't need it.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /sites/{siteId}/media/grant`
     * @see https://developer.luodastudio.com/api/reference#MediaController_grant
     */
    getGrant: async (siteId: string, options?: RequestOptions): Promise<{ grant: string; expiresAt: string }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/media/grant`, options }),
    /**
     * List media
     *
     * Lists the files in the site's media library, newest first. Filter with ?folder=, ?tag= or ?q=. Send ?limit= (1 to 100, default 20) and ?offset= to get one page back with total, limit, offset and the library's folders; a paged request can also take ?usage=unused or ?usage=used. The rate limit counts only requests that send ?usage=.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/media`
     * @see https://developer.luodastudio.com/api/reference#MediaController_list
     */
    list: async (siteId: string, query?: { folder?: QueryValue; kind?: QueryValue; limit?: QueryValue; offset?: QueryValue; q?: QueryValue; tag?: QueryValue; usage?: QueryValue }, options?: RequestOptions): Promise<({ items: MediaItem[]; bytesUsed: number; bytesQuota: number; tier: PlanTier }) | ({ items: MediaItem[]; total: number; limit: number; offset: number; folders: string[]; bytesUsed: number; bytesQuota: number; tier: PlanTier })> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/media`, query, options }),
    /**
     * Every item from `list`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#MediaController_list
     */
    iterateMedia: (siteId: string, query?: Omit<{ folder?: QueryValue; kind?: QueryValue; limit?: QueryValue; offset?: QueryValue; q?: QueryValue; tag?: QueryValue; usage?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<({ items: MediaItem[]; bytesUsed: number; bytesQuota: number; tier: PlanTier }) | ({ items: MediaItem[]; total: number; limit: number; offset: number; folders: string[]; bytesUsed: number; bytesQuota: number; tier: PlanTier }), { items: unknown }>["items"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/media`, query: { ...query, ...page }, options }), { style: "offset", items: "items", pageSize: 100 }, options),
    /**
     * Delete a file
     *
     * Deletes a file from the media library.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 30 requests per minute per user.
     *
     * `DELETE /sites/{siteId}/media/{mediaId}`
     * @see https://developer.luodastudio.com/api/reference#MediaController_remove
     */
    delete: async (siteId: string, mediaId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/media/${seg(mediaId)}`, options }),
    /**
     * Delete several files
     *
     * Deletes up to 200 files from the media library in one call, given their ids. Each file is deleted on its own: deleted lists the ids that went, and failed names the ones that couldn't be removed, with a message such as This file no longer exists. Each file's bytes return to the site's media quota.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 30 requests per minute per user.
     *
     * `POST /sites/{siteId}/media/bulk-delete`
     * @see https://developer.luodastudio.com/api/reference#MediaController_removeMany
     */
    deleteMany: async (siteId: string, body: MediaRemoveManyBody, options?: RequestOptions): Promise<{ ok: boolean; deleted: string[]; failed: Array<{ id: string; message: string }> }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/media/bulk-delete`, body, options }),
    /**
     * Replace a file
     *
     * Uploads a new file in place of an existing one, keeping its id.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 120 requests per hour per user.
     *
     * `POST /sites/{siteId}/media/{mediaId}/replace`
     * @see https://developer.luodastudio.com/api/reference#MediaController_replace
     */
    replace: async (siteId: string, mediaId: string, body: MediaReplaceBody | FormData, options?: RequestOptions): Promise<MediaItem> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/media/${seg(mediaId)}/replace`, multipart: body, options }),
    /**
     * Update media details
     *
     * Changes a file's alt text, focal point, folder or tags.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `PATCH /sites/{siteId}/media/{mediaId}`
     * @see https://developer.luodastudio.com/api/reference#MediaController_updateMeta
     */
    updateMeta: async (siteId: string, mediaId: string, body?: MediaUpdateMetaBody, options?: RequestOptions): Promise<MediaItem> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/media/${seg(mediaId)}`, body, options }),
    /**
     * Upload media
     *
     * Uploads an image, video, MP3 or M4A audio file or PDF in a multipart field named file. The API checks the type from the file's bytes and doesn't accept SVG. Images and PDFs can be up to 25 MB, audio 500 MB and video 2 GB.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 120 requests per hour per user.
     *
     * `POST /sites/{siteId}/media`
     * @see https://developer.luodastudio.com/api/reference#MediaController_upload
     */
    upload: async (siteId: string, body: MediaUploadBody | FormData, options?: RequestOptions): Promise<MediaItem> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/media`, multipart: body, options }),
    /**
     * Upload a font
     *
     * Uploads a WOFF2 font in a multipart field named file, with family, weight, style and licence=accepted. The API checks the file is a real font and refuses collections. Files can be up to 2 MB. Needs the theme permission as well.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 60 requests per hour per user.
     *
     * `POST /sites/{siteId}/media/fonts`
     * @see https://developer.luodastudio.com/api/reference#MediaController_uploadFont
     */
    uploadFont: async (siteId: string, body: MediaUploadFontBody | FormData, options?: RequestOptions): Promise<{ font: { mediaId: string; family: string; weight: number; style: "normal" | "italic"; src: string }; embeddedFamily: string | null }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/media/fonts`, multipart: body, options }),
    /**
     * Get media usage
     *
     * Reports where each file in the media library is used on the site, so you can find unused files.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/media/usage`
     * @see https://developer.luodastudio.com/api/reference#MediaController_usage
     */
    getUsage: async (siteId: string, options?: RequestOptions): Promise<{ usage: Record<string, { inUse: boolean; locations: string[]; moreLocations: number; revisionCount: number }>; revisionsScanned: number; incomplete: string[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/media/usage`, options }),
  },
  messaging: {
    /**
     * Count broadcast recipients
     *
     * Returns how many members a broadcast to the given tiers would reach.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/messages/broadcasts/audience`
     * @see https://developer.luodastudio.com/api/reference#MessagingController_audience
     */
    getBroadcastAudience: async (siteId: string, body?: MessagingAudienceBody, options?: RequestOptions): Promise<{ recipientCount: number }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/messages/broadcasts/audience`, body, options }),
    /**
     * List member broadcasts
     *
     * Lists the messages the site sent to its paying members.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/messages/broadcasts`
     * @see https://developer.luodastudio.com/api/reference#MessagingController_broadcasts
     */
    listBroadcasts: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue }, options?: RequestOptions): Promise<({ broadcasts: Broadcast[] }) | ({ broadcasts: Broadcast[]; total: number; limit: number; offset: number })> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/messages/broadcasts`, query, options }),
    /**
     * Every item from `listBroadcasts`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#MessagingController_broadcasts
     */
    iterateBroadcasts: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<({ broadcasts: Broadcast[] }) | ({ broadcasts: Broadcast[]; total: number; limit: number; offset: number }), { broadcasts: unknown }>["broadcasts"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/messages/broadcasts`, query: { ...query, ...page }, options }), { style: "offset", items: "broadcasts", pageSize: 100 }, options),
    /**
     * Read the member inbox
     *
     * Lists members' replies to broadcasts, grouped by conversation.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per hour per user.
     *
     * `GET /sites/{siteId}/messages/inbox`
     * @see https://developer.luodastudio.com/api/reference#MessagingController_inbox
     */
    listInbox: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue }, options?: RequestOptions): Promise<({ threads: InboxThread[] }) | ({ threads: InboxThread[]; total: number; limit: number; offset: number })> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/messages/inbox`, query, options }),
    /**
     * Every item from `listInbox`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#MessagingController_inbox
     */
    iterateInbox: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<({ threads: InboxThread[] }) | ({ threads: InboxThread[]; total: number; limit: number; offset: number }), { threads: unknown }>["threads"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/messages/inbox`, query: { ...query, ...page }, options }), { style: "offset", items: "threads", pageSize: 100 }, options),
    /**
     * Moderate a member reply
     *
     * Sets a member reply to visible, held or removed.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content, Blog only or Moderator role.
     *
     * `POST /sites/{siteId}/messages/{messageId}/moderate`
     * @see https://developer.luodastudio.com/api/reference#MessagingController_moderate
     */
    moderateMessage: async (siteId: string, messageId: string, body: MessagingModerateBody, options?: RequestOptions): Promise<InboxMessage> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/messages/${seg(messageId)}/moderate`, body, options }),
    /**
     * List held member replies
     *
     * Lists member replies waiting for a moderator.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content, Blog only or Moderator role.
     *
     * `GET /sites/{siteId}/messages/moderation`
     * @see https://developer.luodastudio.com/api/reference#MessagingController_moderationQueue
     */
    listHeldMessages: async (siteId: string, options?: RequestOptions): Promise<{ messages: Array<InboxMessage & { customerId: string; spamScore: number }> }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/messages/moderation`, options }),
    /**
     * Mark a conversation read
     *
     * Marks one member conversation as read.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/messages/threads/{broadcastId}/{customerId}/read`
     * @see https://developer.luodastudio.com/api/reference#MessagingController_read
     */
    markThreadRead: async (siteId: string, broadcastId: string, customerId: string, options?: RequestOptions): Promise<{ marked: number }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/messages/threads/${seg(broadcastId)}/${seg(customerId)}/read`, options }),
    /**
     * Reply to a member
     *
     * Sends a reply, as the site, in one member conversation.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per hour per user.
     *
     * `POST /sites/{siteId}/messages/threads/{broadcastId}/{customerId}/reply`
     * @see https://developer.luodastudio.com/api/reference#MessagingController_reply
     */
    replyToMember: async (siteId: string, broadcastId: string, customerId: string, body: MessagingReplyBody, options?: RequestOptions): Promise<InboxMessage> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/messages/threads/${seg(broadcastId)}/${seg(customerId)}/reply`, body, options }),
    /**
     * Send a member broadcast
     *
     * Sends a message to members. Limit it to tiers with requiredTierIds.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /sites/{siteId}/messages/broadcasts`
     * @see https://developer.luodastudio.com/api/reference#MessagingController_send
     */
    sendBroadcast: async (siteId: string, body: MessagingSendBody, options?: RequestOptions): Promise<Broadcast> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/messages/broadcasts`, body, options }),
  },
  newsletter: {
    /**
     * Get the sending allowance
     *
     * Returns how many newsletter emails the plan includes each month, how many are used, and when the count resets. The allowance belongs to the site owner's account and is shared by all of their sites.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/newsletter/allowance`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_allowance
     */
    getAllowance: async (siteId: string, options?: RequestOptions): Promise<NewsletterAllowance> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/newsletter/allowance`, options }),
    /**
     * Count recipients
     *
     * Returns how many confirmed subscribers a campaign would reach. Add ?listId= for one list or ?segmentId= for a saved segment.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 600 requests per hour per user.
     *
     * `GET /sites/{siteId}/newsletter/audience-count`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_audienceCount
     */
    countAudience: async (siteId: string, query?: { listId?: QueryValue; segmentId?: QueryValue }, options?: RequestOptions): Promise<{ confirmed: number }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/newsletter/audience-count`, query, options }),
    /**
     * Get campaign results
     *
     * Returns sent, open and click numbers for a campaign, with open and click rates. An A/B campaign adds ab: each subject's test sample, opens and clicks, the phase (testing, waiting, winner_queued, sending_winner, done), when the winner is picked, and the winner.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/newsletter/campaigns/{id}/analytics`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_campaignAnalytics
     */
    getCampaignAnalytics: async (siteId: string, id: string, options?: RequestOptions): Promise<CampaignAnalytics> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/newsletter/campaigns/${seg(id)}/analytics`, options }),
    /**
     * List campaigns
     *
     * Lists newsletter campaigns, sent and unsent.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/newsletter/campaigns`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_campaigns
     */
    listCampaigns: async (siteId: string, options?: RequestOptions): Promise<NewsletterCampaign[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/newsletter/campaigns`, options }),
    /**
     * Create a campaign
     *
     * Creates a newsletter campaign with a subject and body, optionally for one list or one saved segment (segmentId). You can also send a preheader (preview text), a layout (classic, banner, centered or letter) and an A/B test: subjectB with abTest { samplePercent 10-50, waitHours 1-24, metric clicks or opens }. Nothing is sent yet.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /sites/{siteId}/newsletter/campaigns`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_createCampaign
     */
    createCampaign: async (siteId: string, body: NewsletterCreateCampaignBody, options?: RequestOptions): Promise<NewsletterCampaign> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/newsletter/campaigns`, body, options }),
    /**
     * Create a newsletter list
     *
     * Adds a list with the name you send.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/newsletter/lists`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_createList
     */
    createSubscriberList: async (siteId: string, body?: NewsletterCreateListBody, options?: RequestOptions): Promise<{ id: string; name: string }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/newsletter/lists`, body, options }),
    /**
     * Create a segment
     *
     * Saves a named set of rules (status, listId, tagsAny, tagsAll, source, joinedAfter, engagement, memberTier) that a campaign can use as its audience. A segment needs at least one rule, and a site can have up to 50 segments. memberTier matches subscribers whose email belongs to a paid member: productIds names up to 20 membership tiers (empty means any tier) and statuses picks from active, trialing and past_due (empty means active and trialing).
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/newsletter/segments`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_createSegment
     */
    createSubscriberSegment: async (siteId: string, body: NewsletterCreateSegmentBody, options?: RequestOptions): Promise<SubscriberSegment> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/newsletter/segments`, body, options }),
    /**
     * Save a campaign template
     *
     * Saves a subject, preview text, Markdown body and layout as a template. A site can save up to 50, and the 51st gets TEMPLATE_LIMIT.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per hour per user.
     *
     * `POST /sites/{siteId}/newsletter/templates`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_createTemplate
     */
    saveCampaignTemplate: async (siteId: string, body: NewsletterCreateTemplateBody, options?: RequestOptions): Promise<CampaignTemplate> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/newsletter/templates`, body, options }),
    /**
     * Delete a newsletter list
     *
     * Removes a newsletter list.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `DELETE /sites/{siteId}/newsletter/lists/{id}`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_deleteList
     */
    deleteSubscriberList: async (siteId: string, id: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/newsletter/lists/${seg(id)}`, options }),
    /**
     * Delete a segment
     *
     * Removes a segment. While a draft, scheduled or sending campaign uses it, you get SEGMENT_IN_USE.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `DELETE /sites/{siteId}/newsletter/segments/{id}`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_deleteSegment
     */
    deleteSubscriberSegment: async (siteId: string, id: string, options?: RequestOptions): Promise<{ ok: true }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/newsletter/segments/${seg(id)}`, options }),
    /**
     * Delete a campaign template
     *
     * Removes a saved template. Campaigns made from it keep their content.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `DELETE /sites/{siteId}/newsletter/templates/{id}`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_deleteTemplate
     */
    deleteCampaignTemplate: async (siteId: string, id: string, options?: RequestOptions): Promise<{ ok: true }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/newsletter/templates/${seg(id)}`, options }),
    /**
     * Export subscribers
     *
     * Downloads the subscriber list as CSV with email, status, source, tags and created_at. A token can download it only if it was created with Include customer and visitor data in exports (the export_personal scope); any other token gets a 403 with the code EXPORT_PERSONAL_REQUIRED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/newsletter/export.csv`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_exportSubscribers
     */
    exportSubscribers: async (siteId: string, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/newsletter/export.csv`, as: "text", options }),
    /**
     * Import subscribers
     *
     * Adds subscribers from CSV text in the csv field. With consented set to true they are confirmed at once; otherwise each gets a confirmation email.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /sites/{siteId}/newsletter/import`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_importSubscribers
     */
    importSubscribers: async (siteId: string, body?: NewsletterImportSubscribersBody, options?: RequestOptions): Promise<SubscriberImportResult> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/newsletter/import`, body, options }),
    /**
     * Import subscribers from a file
     *
     * Adds subscribers from a CSV or Ghost JSON file in a multipart field named file. Text fields consented, source and emailColumn work as in the JSON import.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /sites/{siteId}/newsletter/import/file`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_importSubscribersFile
     */
    importSubscribersFile: async (siteId: string, body: NewsletterImportSubscribersFileBody | FormData, options?: RequestOptions): Promise<SubscriberImportResult> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/newsletter/import/file`, multipart: body, options }),
    /**
     * List newsletter lists
     *
     * Lists the site's newsletter lists.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/newsletter/lists`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_lists
     */
    listSubscriberLists: async (siteId: string, options?: RequestOptions): Promise<Array<{ id: string; siteId: string; name: string; createdAt: string }>> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/newsletter/lists`, options }),
    /**
     * Preview a campaign email
     *
     * Returns the full email HTML for a subject, body, preview text and layout, with the site's branding, as subscribers would receive it. Nothing is saved or sent.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 300 requests per hour per user.
     *
     * `POST /sites/{siteId}/newsletter/preview`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_previewCampaign
     */
    previewCampaign: async (siteId: string, body: NewsletterPreviewCampaignBody, options?: RequestOptions): Promise<{ html: string }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/newsletter/preview`, body, options }),
    /**
     * Remove a subscriber
     *
     * Removes one subscriber.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `DELETE /sites/{siteId}/newsletter/subscribers/{id}`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_removeSubscriber
     */
    removeSubscriber: async (siteId: string, id: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/newsletter/subscribers/${seg(id)}`, options }),
    /**
     * Rename a newsletter list
     *
     * Changes a list's name.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `PUT /sites/{siteId}/newsletter/lists/{id}`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_renameList
     */
    renameSubscriberList: async (siteId: string, id: string, body?: NewsletterRenameListBody, options?: RequestOptions): Promise<{ id: string; name: string }> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/newsletter/lists/${seg(id)}`, body, options }),
    /**
     * Schedule a campaign
     *
     * Sets the date and time, in scheduledAt, when a campaign is sent.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /sites/{siteId}/newsletter/campaigns/{id}/schedule`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_scheduleCampaign
     */
    scheduleCampaign: async (siteId: string, id: string, body: NewsletterScheduleCampaignBody, options?: RequestOptions): Promise<NewsletterCampaign> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/newsletter/campaigns/${seg(id)}/schedule`, body, options }),
    /**
     * List segments
     *
     * Lists the site's saved subscriber segments, by name.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/newsletter/segments`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_segments
     */
    listSegments: async (siteId: string, options?: RequestOptions): Promise<SubscriberSegment[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/newsletter/segments`, options }),
    /**
     * Send a campaign
     *
     * Sends a campaign to its subscribers now.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /sites/{siteId}/newsletter/campaigns/{id}/send`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_sendCampaign
     */
    sendCampaign: async (siteId: string, id: string, options?: RequestOptions): Promise<NewsletterCampaign> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/newsletter/campaigns/${seg(id)}/send`, options }),
    /**
     * Set a subscriber's lists
     *
     * Replaces the lists a subscriber belongs to with the ids in listIds.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `PUT /sites/{siteId}/newsletter/subscribers/{id}/lists`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_setSubscriberLists
     */
    setSubscriberLists: async (siteId: string, id: string, body?: NewsletterSetSubscriberListsBody, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/newsletter/subscribers/${seg(id)}/lists`, body, options }),
    /**
     * Set a subscriber's tags
     *
     * Replaces a subscriber's tags with the ones in tags. Tags are trimmed and de-duplicated without regard to case, and you can send up to 20 tags of up to 60 characters each. An empty list clears them.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `PATCH /sites/{siteId}/newsletter/subscribers/{id}/tags`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_setSubscriberTags
     */
    setSubscriberTags: async (siteId: string, id: string, body: NewsletterSetSubscriberTagsBody, options?: RequestOptions): Promise<{ id: string; tags: string[] }> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/newsletter/subscribers/${seg(id)}/tags`, body, options }),
    /**
     * Get a subscriber's lists
     *
     * Returns the ids of the lists a subscriber belongs to.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/newsletter/subscribers/{id}/lists`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_subscriberLists
     */
    listSubscriberMemberships: async (siteId: string, id: string, options?: RequestOptions): Promise<{ listIds: string[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/newsletter/subscribers/${seg(id)}/lists`, options }),
    /**
     * List subscribers
     *
     * Returns the confirmed, pending and total subscriber counts and up to 500 subscribers, newest first. Narrow it with q (part of an email address) and status (pending, confirmed or unsubscribed), and page with limit and offset. matching is how many subscribers fit the filter. To get everyone at once, use Export subscribers.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/newsletter/subscribers`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_subscribers
     */
    listSubscribers: async (siteId: string, query?: { joinedAfter?: QueryValue; joinedBefore?: QueryValue; limit?: QueryValue; offset?: QueryValue; q?: QueryValue; source?: QueryValue; status?: QueryValue; tag?: QueryValue }, options?: RequestOptions): Promise<NewsletterSubscribersView> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/newsletter/subscribers`, query, options }),
    /**
     * Every item from `listSubscribers`, fetched page by page.
     *
     * Pages of 500 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_subscribers
     */
    iterateSubscribers: (siteId: string, query?: Omit<{ joinedAfter?: QueryValue; joinedBefore?: QueryValue; limit?: QueryValue; offset?: QueryValue; q?: QueryValue; source?: QueryValue; status?: QueryValue; tag?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<NewsletterSubscribersView, { subscribers: unknown }>["subscribers"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/newsletter/subscribers`, query: { ...query, ...page }, options }), { style: "offset", items: "subscribers", pageSize: 500 }, options),
    /**
     * List campaign templates
     *
     * Returns the first-party starter templates and the site's saved templates.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/newsletter/templates`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_templates
     */
    listTemplates: async (siteId: string, options?: RequestOptions): Promise<{ starters: CampaignStarter[]; saved: CampaignTemplate[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/newsletter/templates`, options }),
    /**
     * Send a test email
     *
     * Sends a campaign to one address. If you leave out to, it goes to your account email.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /sites/{siteId}/newsletter/campaigns/{id}/test`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_testSendCampaign
     */
    testSendCampaign: async (siteId: string, id: string, body?: NewsletterTestSendCampaignBody, options?: RequestOptions): Promise<{ ok: true; to: string; state: "attempted" | "suppressed"; reason: string | null }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/newsletter/campaigns/${seg(id)}/test`, body, options }),
    /**
     * Unschedule a campaign
     *
     * Cancels a campaign's scheduled send.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/newsletter/campaigns/{id}/unschedule`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_unscheduleCampaign
     */
    unscheduleCampaign: async (siteId: string, id: string, options?: RequestOptions): Promise<NewsletterCampaign> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/newsletter/campaigns/${seg(id)}/unschedule`, options }),
    /**
     * Update a campaign
     *
     * Changes a draft campaign. Send subject and body every time; listId, segmentId, preheader, layout, subjectB and abTest keep their values when left out. An empty listId and segmentId send to every confirmed subscriber, and abTest null turns the A/B test off. Unschedule a scheduled campaign before you edit it.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 120 requests per hour per user.
     *
     * `PUT /sites/{siteId}/newsletter/campaigns/{id}`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_updateCampaign
     */
    updateCampaign: async (siteId: string, id: string, body: NewsletterUpdateCampaignBody, options?: RequestOptions): Promise<NewsletterCampaign> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/newsletter/campaigns/${seg(id)}`, body, options }),
    /**
     * Update a segment
     *
     * Replaces a segment's name and rules. Campaigns that use it pick up the new rules when they send.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `PUT /sites/{siteId}/newsletter/segments/{id}`
     * @see https://developer.luodastudio.com/api/reference#NewsletterController_updateSegment
     */
    updateSubscriberSegment: async (siteId: string, id: string, body: NewsletterUpdateSegmentBody, options?: RequestOptions): Promise<SubscriberSegment> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/newsletter/segments/${seg(id)}`, body, options }),
  },
  organizations: {
    /**
     * Get an organization
     *
     * Returns one organization you belong to.
     *
     * Token scope: read.
     *
     * `GET /organizations/{orgId}`
     * @see https://developer.luodastudio.com/api/reference#OrganizationsController_get
     */
    getOrganization: async (orgId: string, options?: RequestOptions): Promise<OrganizationDetail> =>
      t.send({ method: "GET", path: `/organizations/${seg(orgId)}`, options }),
    /**
     * List organizations
     *
     * Lists the organizations you belong to, with your role and the number of sites in each.
     *
     * Token scope: read.
     *
     * `GET /organizations`
     * @see https://developer.luodastudio.com/api/reference#OrganizationsController_list
     */
    listOrganizations: async (options?: RequestOptions): Promise<OrganizationSummary[]> =>
      t.send({ method: "GET", path: `/organizations`, options }),
    /**
     * List organization members
     *
     * Lists the invited members of an organization you belong to. The owner isn't in this list, but Get an organization returns the full roster with the owner first. Changing members needs a signed-in session.
     *
     * Token scope: read.
     *
     * `GET /organizations/{orgId}/members`
     * @see https://developer.luodastudio.com/api/reference#OrganizationsController_members
     */
    listMembers: async (orgId: string, options?: RequestOptions): Promise<OrgMember[]> =>
      t.send({ method: "GET", path: `/organizations/${seg(orgId)}/members`, options }),
  },
  platform: {
    /**
     * Check store availability
     *
     * Tells you whether the platform allows a store on this site. Store routes answer 404 unless this says available and the store is also switched on in the site's settings (settings.commerce.enabled), so check both first.
     *
     * Token scope: read.
     * Rate limit: 300 requests per hour per user.
     *
     * `GET /sites/{siteId}/commerce-availability`
     * @see https://developer.luodastudio.com/api/reference#CommerceAvailabilityController_forSite
     */
    getCommerceAvailability: async (siteId: string, options?: RequestOptions): Promise<SiteCommerceAvailability> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/commerce-availability`, options }),
    /**
     * Check domain registration
     *
     * Tells you whether buying and transferring domains through luodastudio is switched on.
     *
     * Token scope: read.
     *
     * `GET /platform/domain-registration`
     * @see https://developer.luodastudio.com/api/reference#DomainRegistrationController_status
     */
    getDomainRegistrationStatus: async (options?: RequestOptions): Promise<{ enabled: boolean }> =>
      t.send({ method: "GET", path: `/platform/domain-registration`, options }),
  },
  plugins: {
    /**
     * Get a playground frame link
     *
     * Returns a link, good for 10 minutes, that runs a block or widget's script from your build on luodasandbox.com. Send the type in the body.
     *
     * Token scope: write.
     * Rate limit: 120 requests per minute per user.
     *
     * `POST /plugins/playground/builds/{buildId}/frames`
     * @see https://developer.luodastudio.com/api/reference#PluginPlaygroundController_frame
     */
    playgroundFrame: async (buildId: string, body: PluginsFrameBody, options?: RequestOptions): Promise<PluginPlaygroundFrame> =>
      t.send({ method: "POST", path: `/plugins/playground/builds/${seg(buildId)}/frames`, body, options }),
    /**
     * Get a playground build
     *
     * Returns one of your playground builds with its check findings and the blocks and widgets it adds.
     *
     * Token scope: read.
     *
     * `GET /plugins/playground/builds/{buildId}`
     * @see https://developer.luodastudio.com/api/reference#PluginPlaygroundController_get
     */
    getPlaygroundBuild: async (buildId: string, options?: RequestOptions): Promise<PluginPlaygroundBuild> =>
      t.send({ method: "GET", path: `/plugins/playground/builds/${seg(buildId)}`, options }),
    /**
     * List your playground builds
     *
     * Lists the plugin builds you uploaded to the playground that haven't expired. The playground isn't open yet, so this answers 404 for now.
     *
     * Token scope: read.
     *
     * `GET /plugins/playground/builds`
     * @see https://developer.luodastudio.com/api/reference#PluginPlaygroundController_list
     */
    listPlaygroundBuilds: async (options?: RequestOptions): Promise<PluginPlaygroundBuild[]> =>
      t.send({ method: "GET", path: `/plugins/playground/builds`, options }),
    /**
     * Get a playground preview link
     *
     * Returns a link, good for 10 minutes, to a sample page on luodasandbox.com that shows a block or widget from your build with the settings you send. Send the type, an optional theme slug and the props in the body.
     *
     * Token scope: write.
     * Rate limit: 120 requests per minute per user.
     *
     * `POST /plugins/playground/builds/{buildId}/previews`
     * @see https://developer.luodastudio.com/api/reference#PluginPlaygroundController_preview
     */
    playgroundPreview: async (buildId: string, body: PluginsPreviewBody, options?: RequestOptions): Promise<PluginPlaygroundFrame> =>
      t.send({ method: "POST", path: `/plugins/playground/builds/${seg(buildId)}/previews`, body, options }),
    /**
     * Delete a playground build
     *
     * Deletes one of your playground builds before it expires.
     *
     * Token scope: write.
     *
     * `DELETE /plugins/playground/builds/{buildId}`
     * @see https://developer.luodastudio.com/api/reference#PluginPlaygroundController_remove
     */
    deletePlaygroundBuild: async (buildId: string, options?: RequestOptions): Promise<{ deleted: true }> =>
      t.send({ method: "DELETE", path: `/plugins/playground/builds/${seg(buildId)}`, options }),
    /**
     * Upload a playground build
     *
     * Runs the submission checks on a plugin zip, in a multipart field named file, and keeps it for 7 days so you can try it before review. Needs a verified email.
     *
     * Token scope: write.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /plugins/playground/builds`
     * @see https://developer.luodastudio.com/api/reference#PluginPlaygroundController_upload
     */
    uploadPlaygroundBuild: async (body: PluginsUploadBody | FormData, options?: RequestOptions): Promise<PluginPlaygroundBuild> =>
      t.send({ method: "POST", path: `/plugins/playground/builds`, multipart: body, options }),
    /**
     * Check a plugin bundle
     *
     * Runs the submission checks on a plugin zip, in a multipart field named file, and returns the findings. Nothing is saved.
     *
     * Token scope: write.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /plugins/bundles/analyze`
     * @see https://developer.luodastudio.com/api/reference#PluginsController_analyze
     */
    analyzeBundle: async (body: PluginsAnalyzeBody | FormData, options?: RequestOptions): Promise<PluginBundleAnalysis> =>
      t.send({ method: "POST", path: `/plugins/bundles/analyze`, multipart: body, options }),
    /**
     * Install a plugin
     *
     * Installs an approved plugin version on a site. When the plugin asks for permissions, send the acknowledgedHash from the version's public permissions route or the install fails.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per hour per user.
     *
     * `POST /sites/{siteId}/plugins/install`
     * @see https://developer.luodastudio.com/api/reference#PluginsController_install
     */
    installPlugin: async (siteId: string, body: PluginsInstallBody, options?: RequestOptions): Promise<{ installedPlugins: number }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/plugins/install`, body, options }),
    /**
     * List your plugins
     *
     * Lists the plugin versions you submitted and their review status.
     *
     * Token scope: read.
     *
     * `GET /plugins/mine`
     * @see https://developer.luodastudio.com/api/reference#PluginsController_mine
     */
    listMySubmissions: async (options?: RequestOptions): Promise<PluginCatalogEntry[]> =>
      t.send({ method: "GET", path: `/plugins/mine`, options }),
    /**
     * Get the plugin signing key
     *
     * Returns the public key luodastudio uses to sign approved plugins.
     *
     * Token scope: read.
     *
     * `GET /plugins/signing-key`
     * @see https://developer.luodastudio.com/api/reference#PluginsController_signingKey
     */
    getSigningKey: async (options?: RequestOptions): Promise<{ publicKeyPem: string }> =>
      t.send({ method: "GET", path: `/plugins/signing-key`, options }),
    /**
     * Submit a plugin
     *
     * Uploads a plugin zip, in a multipart field named file, for review. Add a changelog text field to describe the version.
     *
     * Token scope: write.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /plugins/bundles/submit`
     * @see https://developer.luodastudio.com/api/reference#PluginsController_submit
     */
    submitBundle: async (body: PluginsSubmitBody | FormData, options?: RequestOptions): Promise<{ analysis: PluginBundleAnalysis; version: PluginCatalogEntry }> =>
      t.send({ method: "POST", path: `/plugins/bundles/submit`, multipart: body, options }),
    /**
     * Update a plugin listing
     *
     * Changes the marketplace listing text and links for a plugin you published.
     *
     * Token scope: write.
     *
     * `PATCH /plugins/{pluginId}/listing`
     * @see https://developer.luodastudio.com/api/reference#PluginsController_updateListing
     */
    updateListing: async (pluginId: string, body?: PluginsUpdateListingBody, options?: RequestOptions): Promise<MarketplaceListing> =>
      t.send({ method: "PATCH", path: `/plugins/${seg(pluginId)}/listing`, body, options }),
    /**
     * Update an installed plugin
     *
     * Moves a site to the newest approved version of an installed plugin. When that version asks for any permissions, even ones the installed version already had, send its acknowledgedHash from the version's public permissions route.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per hour per user.
     *
     * `POST /sites/{siteId}/plugins/{pluginId}/update`
     * @see https://developer.luodastudio.com/api/reference#PluginsController_updatePlugin
     */
    updateSitePlugin: async (siteId: string, pluginId: string, body?: PluginsUpdatePluginBody, options?: RequestOptions): Promise<{ updated: boolean; version: string; installedPlugins?: number }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/plugins/${seg(pluginId)}/update`, body, options }),
    /**
     * List plugin updates
     *
     * Lists the site's installed plugins and theme with any newer approved versions.
     *
     * Token scope: read.
     *
     * `GET /sites/{siteId}/plugins/updates`
     * @see https://developer.luodastudio.com/api/reference#PluginsController_updates
     */
    listSitePluginUpdates: async (siteId: string, options?: RequestOptions): Promise<Array<{ kind: "plugin" | "theme"; refId: string; name: string; installedVersion: string; latestVersion: string; updateAvailable: boolean; lifecycle: "active" | "deprecated" | "eol"; deprecationNote: string; eolAt: string | null; changelogSince: string }>> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/plugins/updates`, options }),
  },
  portability: {
    /**
     * Import content
     *
     * Imports a WordPress or Squarespace XML, Ghost JSON or luodastudio zip export, sent in a multipart field named file. A luodastudio zip replaces the whole draft; the other formats add pages and posts to it. A revision of the old draft is saved first. When the site owner imports a luodastudio zip that holds subscribers, customers, orders, coupons, comments, bookings or form submissions, each set is restored only if the site has none yet, and the result's personal field says what came back. If the zip would add confirmed subscribers, the import is refused with 400 SUBSCRIBER_CONSENT_REQUIRED unless you add subscriberConsent=true to the query, which says each of them agreed to get email from you. Nothing is emailed, no webhook fires, orders keep their history without touching stock or charging anyone, and no gift card is created.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 3 requests per hour per user.
     *
     * `POST /sites/{siteId}/import/apply`
     * @see https://developer.luodastudio.com/api/reference#PortabilityController_apply
     */
    importApply: async (siteId: string, body: PortabilityApplyBody | FormData, query?: { subscriberConsent?: QueryValue }, options?: RequestOptions): Promise<{ pagesAdded: number; postsAdded: number; redirectsAdded: number; mediaUploaded: number; mediaSkipped: number; revisionLabel: string; personal?: PortabilityPersonalImport; warnings?: string[] }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/import/apply`, multipart: body, query, options }),
    /**
     * Import a website
     *
     * Reads pages from a public website and imports them into the site.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 2 requests per hour per user.
     *
     * `POST /sites/{siteId}/import/crawl/apply`
     * @see https://developer.luodastudio.com/api/reference#PortabilityController_crawlApply
     */
    importCrawlApply: async (siteId: string, body: PortabilityCrawlApplyBody, options?: RequestOptions): Promise<{ pagesAdded: number; postsAdded: number; redirectsAdded: number; mediaUploaded: number; mediaSkipped: number; revisionLabel: string }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/import/crawl/apply`, body, options }),
    /**
     * Preview a website import
     *
     * Reads pages from a public website and reports what an import would add. Nothing is saved.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 2 requests per hour per user.
     *
     * `POST /sites/{siteId}/import/crawl/dry-run`
     * @see https://developer.luodastudio.com/api/reference#PortabilityController_crawlDryRun
     */
    importCrawlDryRun: async (siteId: string, body: PortabilityCrawlDryRunBody, options?: RequestOptions): Promise<{ source: "url-crawl"; summary: { pages: number; posts: number; media: number; redirects: number; unsupportedBlocks: number }; items: Array<{ kind: string; title: string; disposition: "will_import" | "wont_import" | "partial"; detail: string }>; estimatedMediaBytes: number; warnings: string[] }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/import/crawl/dry-run`, body, options }),
    /**
     * Preview an import
     *
     * Reads a WordPress or Squarespace XML, Ghost JSON or luodastudio zip export, in a multipart field named file, and reports what an import would add. Nothing is saved.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /sites/{siteId}/import/dry-run`
     * @see https://developer.luodastudio.com/api/reference#PortabilityController_dryRun
     */
    importDryRun: async (siteId: string, body: PortabilityDryRunBody | FormData, options?: RequestOptions): Promise<{ source: "wordpress" | "squarespace" | "ghost" | "url-crawl" | "luodastudio-bundle"; summary: { pages: number; posts: number; media: number; redirects: number; unsupportedBlocks: number }; items: Array<{ kind: string; title: string; disposition: "will_import" | "wont_import" | "partial"; detail: string }>; estimatedMediaBytes: number; warnings: string[]; personal?: PortabilityPersonalCounts }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/import/dry-run`, multipart: body, options }),
    /**
     * Export a site
     *
     * Downloads the whole site as a zip you can keep as a backup or import elsewhere. When the site owner calls it, the zip also holds subscribers, customers, orders, coupons, comments, bookings and form submissions, without sign-in, unsubscribe or order-status tokens. With a token, the owner gets that data only if the token was created with Include customer and visitor data in exports (the export_personal scope); otherwise the export is content only. Anyone else gets the content only. The x-luoda-export-personal response header is true or false to say which you got.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 10 requests per hour per user.
     *
     * `GET /sites/{siteId}/export`
     * @see https://developer.luodastudio.com/api/reference#PortabilityController_exportZip
     */
    exportZip: async (siteId: string, options?: RequestOptions): Promise<Blob> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/export`, as: "blob", options }),
  },
  seoHealth: {
    /**
     * Get the SEO health report
     *
     * Returns the latest SEO health report for the site's published pages, with every issue's severity, type, page, what's wrong and how to fix it in the editor, plus summaries of the last five checks, whether a check is running, when the next weekly check is due and when another check can be started. The SEO health app must be installed on the site.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 300 requests per minute per user.
     *
     * `GET /sites/{siteId}/seo-health`
     * @see https://developer.luodastudio.com/api/reference#SeoHealthController_overview
     */
    getOverview: async (siteId: string, options?: RequestOptions): Promise<SeoHealthOverview> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/seo-health`, options }),
    /**
     * Run an SEO health check
     *
     * Starts a check of the site's published pages in the background and answers 202 with the report as it stands, marked as running. Poll the report until running is false. Internal links, redirects and page SEO are read from the published files; external links are checked with a HEAD request, then a small ranged GET, from a user agent that names luodastudio, at most 300 per check and 25 per site they point to, never to a private address, and results are kept for a day. One check runs per site at a time, and another can start ten minutes after the last one. Send an empty JSON object. The SEO health app must be installed and the site published.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 12 requests per hour per user.
     *
     * `POST /sites/{siteId}/seo-health/run`
     * @see https://developer.luodastudio.com/api/reference#SeoHealthController_run
     */
    runCheck: async (siteId: string, options?: RequestOptions): Promise<SeoHealthOverview> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/seo-health/run`, options }),
  },
  sites: {
    /**
     * Switch template
     *
     * Replaces the draft with a fresh document from another template and removes installed plugins from it. A revision of the old draft is saved first.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /sites/{siteId}/template`
     * @see https://developer.luodastudio.com/api/reference#SitesController_applyTemplate
     */
    applyTemplate: async (siteId: string, body: SitesApplyTemplateBody, options?: RequestOptions): Promise<{ site: SiteSummary; document: unknown }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/template`, body, options }),
    /**
     * Read the audit log
     *
     * Lists recent actions on the site, newest first. Use ?limit= (1 to 200, default 100) and ?before= to page back: send the last entry's createdAt and id joined by a bar (createdAt|id) so entries recorded in the same millisecond aren't skipped. A plain createdAt still works.
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     *
     * `GET /sites/{siteId}/audit-log`
     * @see https://developer.luodastudio.com/api/reference#SitesController_auditLog
     */
    listAuditLog: async (siteId: string, query?: { before?: QueryValue; limit?: QueryValue }, options?: RequestOptions): Promise<SiteAuditEntry[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/audit-log`, query, options }),
    /**
     * Every item from `listAuditLog`, fetched page by page.
     *
     * Pages of 200 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#SitesController_auditLog
     */
    iterateAuditLog: (siteId: string, query?: Omit<{ before?: QueryValue; limit?: QueryValue }, "before" | "limit">, options?: PageOptions): AsyncIterable<Extract<SiteAuditEntry[], readonly unknown[]>[number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/audit-log`, query: { ...query, ...page }, options }), { style: "before", items: null, pageSize: 200 }, options),
    /**
     * Cancel a scheduled publish
     *
     * Clears the scheduled publish time for a site.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     *
     * `DELETE /sites/{siteId}/schedule-publish`
     * @see https://developer.luodastudio.com/api/reference#SitesController_cancelSchedulePublish
     */
    cancelSchedulePublish: async (siteId: string, options?: RequestOptions): Promise<{ scheduledPublishAt: string | null }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/schedule-publish`, options }),
    /**
     * Duplicate a site
     *
     * Copies a site's pages, styling and settings into a new site with its own name and subdomain. The optional copy object picks what else comes along: media, reusableBlocks and blog (on unless set to false), and products, subscribers and redirects (off unless set to true). If the copied files would not fit the plan's storage, you get CLONE_STORAGE_FULL. The new site counts toward your plan's site limit.
     *
     * Token scope: write.
     * Who can call it: The site owner or an admin of the site's organization.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /sites/{siteId}/clone`
     * @see https://developer.luodastudio.com/api/reference#SitesController_clone
     */
    cloneSite: async (siteId: string, body: SitesCloneBody, options?: RequestOptions): Promise<{ site: { id: string; name: string; subdomain: string } }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/clone`, body, options }),
    /**
     * Check what a duplicate would copy
     *
     * Returns how many media files, reusable blocks, posts, products, subscribers and redirects the site has, the storage its media and download files use, the plan's storage per site, the default copy choices, and whether you have a free site slot.
     *
     * Token scope: read.
     * Who can call it: The site owner or an admin of the site's organization.
     *
     * `GET /sites/{siteId}/clone/preflight`
     * @see https://developer.luodastudio.com/api/reference#SitesController_clonePreflight
     */
    clonePreflight: async (siteId: string, options?: RequestOptions): Promise<ClonePreflight> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/clone/preflight`, options }),
    /**
     * List contact messages
     *
     * Lists what visitors sent through the Contact form block, newest first, with each sender's name and email. limit is 1 to 100 (default 20) and offset skips that many; the page comes back as messages with total, limit and offset.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/contact-messages`
     * @see https://developer.luodastudio.com/api/reference#SitesController_contactMessages
     */
    listContactMessages: async (siteId: string, query?: { limit?: QueryValue; offset?: QueryValue }, options?: RequestOptions): Promise<ContactMessagesPage> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/contact-messages`, query, options }),
    /**
     * Every item from `listContactMessages`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#SitesController_contactMessages
     */
    iterateContactMessages: (siteId: string, query?: Omit<{ limit?: QueryValue; offset?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<ContactMessagesPage, { messages: unknown }>["messages"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/contact-messages`, query: { ...query, ...page }, options }), { style: "offset", items: "messages", pageSize: 100 }, options),
    /**
     * Create a site
     *
     * Creates a new site with a name and a subdomain, optionally from a template. It fails if you have already reached your plan's site limit.
     *
     * Token scope: write.
     *
     * `POST /sites`
     * @see https://developer.luodastudio.com/api/reference#SitesController_create
     */
    createSite: async (body: SitesCreateBody, options?: RequestOptions): Promise<{ site: SiteSummary; document: unknown }> =>
      t.send({ method: "POST", path: `/sites`, body, options }),
    /**
     * Create a staging link
     *
     * Creates a private staging link that works without an account, and returns it. The link expires. Only the Pro plan has staging links, and other plans get 403 TIER_REQUIRED.
     *
     * Token scope: write.
     * Who can call it: The site owner or an admin of the site's organization.
     *
     * `POST /sites/{siteId}/staging`
     * @see https://developer.luodastudio.com/api/reference#SitesController_createStaging
     */
    createStaging: async (siteId: string, options?: RequestOptions): Promise<StagingStatus> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/staging`, options }),
    /**
     * Delete a form submission
     *
     * Deletes one form submission and any files uploaded with it, and frees their form upload storage. It can't be undone.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     *
     * `DELETE /sites/{siteId}/form-submissions/{submissionId}`
     * @see https://developer.luodastudio.com/api/reference#SitesController_deleteFormSubmission
     */
    deleteFormSubmission: async (siteId: string, submissionId: string, options?: RequestOptions): Promise<{ ok: true }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/form-submissions/${seg(submissionId)}`, options }),
    /**
     * Delete a redirect
     *
     * Removes one redirect. The live site stops redirecting straight away.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `DELETE /sites/{siteId}/redirects/{redirectId}`
     * @see https://developer.luodastudio.com/api/reference#SitesController_deleteRedirect
     */
    deleteRedirect: async (siteId: string, redirectId: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/redirects/${seg(redirectId)}`, options }),
    /**
     * Compare a revision
     *
     * Shows what changed between a revision and the current draft, or another revision named in ?against=.
     *
     * Token scope: read.
     *
     * `GET /sites/{siteId}/revisions/{revisionId}/diff`
     * @see https://developer.luodastudio.com/api/reference#SitesController_diffRevision
     */
    diffRevision: async (siteId: string, revisionId: string, query?: { against?: QueryValue }, options?: RequestOptions): Promise<{ from: { id: string; label: string | null; createdAt: string }; to: { id: string; label?: string; createdAt?: string | null }; pagesAdded: Array<{ id: string; title: string; slug: string }>; pagesRemoved: Array<{ id: string; title: string; slug: string }>; pagesRenamed: Array<{ id: string; from: string; to: string }>; pagesChanged: Array<{ id: string; title: string; slug: string; blocksBefore?: number; blocksAfter?: number }>; themeChanged: boolean; settingsChanged: boolean; navChanged: boolean; summary: string }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/revisions/${seg(revisionId)}/diff`, query, options }),
    /**
     * Export form submissions
     *
     * Downloads form submissions as CSV, with one column per field label. File fields list the file names. Add ?formId= for one form. A token can download it only if it was created with Include customer and visitor data in exports (the export_personal scope); any other token gets a 403 with the code EXPORT_PERSONAL_REQUIRED.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 10 requests per 10 minutes per user.
     *
     * `GET /sites/{siteId}/form-submissions/export.csv`
     * @see https://developer.luodastudio.com/api/reference#SitesController_exportFormSubmissions
     */
    exportFormSubmissions: async (siteId: string, query?: { formId?: QueryValue }, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/form-submissions/export.csv`, query, as: "text", options }),
    /**
     * Get a form submission
     *
     * Returns one form submission with its fields, and whether each uploaded file is still available.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/form-submissions/{submissionId}`
     * @see https://developer.luodastudio.com/api/reference#SitesController_formSubmission
     */
    getFormSubmission: async (siteId: string, submissionId: string, options?: RequestOptions): Promise<FormSubmission> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/form-submissions/${seg(submissionId)}`, options }),
    /**
     * List forms with submissions
     *
     * Lists every form block that has submissions, including deleted blocks, with the form's latest name and how many submissions it has. The form with the newest submission comes first.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/form-submissions/forms`
     * @see https://developer.luodastudio.com/api/reference#SitesController_formSubmissionForms
     */
    listFormSubmissionForms: async (siteId: string, options?: RequestOptions): Promise<FormSubmissionForm[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/form-submissions/forms`, options }),
    /**
     * List form submissions
     *
     * Lists what visitors sent through the site's form blocks, newest first. Add ?formId= for one form, and ?q= to keep only submissions whose form name or a field value contains that text (paged requests only). Add limit (1 to 100) and offset for one page, returned as submissions with total, limit and offset; without them you get every submission as an array. Contact form messages aren't included.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/form-submissions`
     * @see https://developer.luodastudio.com/api/reference#SitesController_formSubmissions
     */
    listFormSubmissions: async (siteId: string, query?: { formId?: QueryValue; limit?: QueryValue; offset?: QueryValue; q?: QueryValue }, options?: RequestOptions): Promise<(FormSubmission[]) | (FormSubmissionsPage)> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/form-submissions`, query, options }),
    /**
     * Every item from `listFormSubmissions`, fetched page by page.
     *
     * Pages of 100 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#SitesController_formSubmissions
     */
    iterateFormSubmissions: (siteId: string, query?: Omit<{ formId?: QueryValue; limit?: QueryValue; offset?: QueryValue; q?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<(FormSubmission[]) | (FormSubmissionsPage), { submissions: unknown }>["submissions"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/sites/${seg(siteId)}/form-submissions`, query: { ...query, ...page }, options }), { style: "offset", items: "submissions", pageSize: 100 }, options),
    /**
     * Get a site
     *
     * Returns the site, its draft document and draftVersion. Send draftVersion back as expectedVersion when you save the draft. unpublishedChanges is true when the draft differs from what is live.
     *
     * Token scope: read.
     *
     * `GET /sites/{siteId}`
     * @see https://developer.luodastudio.com/api/reference#SitesController_get
     */
    getSite: async (siteId: string, options?: RequestOptions): Promise<{ site: SiteSummary; document: unknown; draftVersion?: number; writableSettings?: string[] | null; unpublishedChanges?: boolean; billingAccess?: boolean }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}`, options }),
    /**
     * Get site password status
     *
     * Tells you whether the whole site is behind a password.
     *
     * Token scope: read.
     * Who can call it: The site owner or an admin of the site's organization.
     *
     * `GET /sites/{siteId}/access`
     * @see https://developer.luodastudio.com/api/reference#SitesController_getAccess
     */
    getSiteAccess: async (siteId: string, options?: RequestOptions): Promise<{ protected: boolean }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/access`, options }),
    /**
     * Get captcha status
     *
     * Tells you whether a captcha secret is set for the site's forms. The secret itself is never returned.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/captcha-secret`
     * @see https://developer.luodastudio.com/api/reference#SitesController_getCaptchaSecret
     */
    getSiteCaptchaSecret: async (siteId: string, options?: RequestOptions): Promise<{ configured: boolean }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/captcha-secret`, options }),
    /**
     * Get the draft
     *
     * Returns the site's draft document on its own, without the site record or version.
     *
     * Token scope: read.
     *
     * `GET /sites/{siteId}/draft`
     * @see https://developer.luodastudio.com/api/reference#SitesController_getDraft
     */
    getDraft: async (siteId: string, options?: RequestOptions): Promise<unknown> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/draft`, options }),
    /**
     * Get the draft version
     *
     * Returns only the draft's current draftVersion, so an open editor can check cheaply whether someone saved since it loaded. When it is higher than yours, read the site again. You can make 120 calls a minute.
     *
     * Token scope: read.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/draft/version`
     * @see https://developer.luodastudio.com/api/reference#SitesController_getDraftVersion
     */
    getDraftVersion: async (siteId: string, options?: RequestOptions): Promise<{ draftVersion: number }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/draft/version`, options }),
    /**
     * Get maintenance mode
     *
     * Tells you whether maintenance mode is on and returns its message.
     *
     * Token scope: read.
     * Who can call it: The site owner or an admin of the site's organization.
     *
     * `GET /sites/{siteId}/maintenance`
     * @see https://developer.luodastudio.com/api/reference#SitesController_getMaintenance
     */
    getMaintenance: async (siteId: string, options?: RequestOptions): Promise<{ enabled: boolean; message: string }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/maintenance`, options }),
    /**
     * Get the staging link
     *
     * Returns the site's private staging link and when it expires, if one is active.
     *
     * Token scope: read.
     * Who can call it: The site owner or an admin of the site's organization.
     *
     * `GET /sites/{siteId}/staging`
     * @see https://developer.luodastudio.com/api/reference#SitesController_getStaging
     */
    getStaging: async (siteId: string, options?: RequestOptions): Promise<StagingStatus> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/staging`, options }),
    /**
     * List sites
     *
     * Lists every site you can work on: sites you own, sites you were invited to, and sites in organizations you own or administer.
     *
     * Token scope: read.
     *
     * `GET /sites`
     * @see https://developer.luodastudio.com/api/reference#SitesController_list
     */
    listSites: async (options?: RequestOptions): Promise<SiteSummary[]> =>
      t.send({ method: "GET", path: `/sites`, options }),
    /**
     * List membership tiers
     *
     * Lists the site's membership tiers, which you can use when you limit pages or posts to members.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     *
     * `GET /sites/{siteId}/membership-tiers`
     * @see https://developer.luodastudio.com/api/reference#SitesController_listMembershipTiers
     */
    listMembershipTiers: async (siteId: string, options?: RequestOptions): Promise<Array<{ id: string; title: string; slug: string; priceCents: number; currency: string; status: "draft" | "active"; trialDays?: number | null; featured?: boolean }>> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/membership-tiers`, options }),
    /**
     * List page access rules
     *
     * Lists every page that is password protected or members only, plus gated blog posts (their pageId is the post id). Anything not listed is public. courseId is set on a course lesson, whose access Courses decides, and null otherwise.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     *
     * `GET /sites/{siteId}/page-access`
     * @see https://developer.luodastudio.com/api/reference#SitesController_listPageAccess
     */
    listPageAccess: async (siteId: string, options?: RequestOptions): Promise<Array<{ pageId: string; slug: string; mode: "public" | "password" | "members"; hasPassword: boolean; requiredTierIds: string[]; courseId?: string | null }>> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/page-access`, options }),
    /**
     * List redirects
     *
     * Lists the site's redirects.
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     *
     * `GET /sites/{siteId}/redirects`
     * @see https://developer.luodastudio.com/api/reference#SitesController_listRedirects
     */
    listRedirects: async (siteId: string, options?: RequestOptions): Promise<Redirect[]> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/redirects`, options }),
    /**
     * Get the site's pending transfer
     *
     * Returns the transfer request this site is waiting on, with the new owner's email and when it expires, or null when there isn't one. courseSales is a warning when the site sold courses in the last 30 days, because those payments stay on your Stripe account and the new owner can't refund them, and null otherwise.
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     *
     * `GET /sites/{siteId}/transfer`
     * @see https://developer.luodastudio.com/api/reference#SitesController_outgoingTransfer
     */
    getOutgoingTransfer: async (siteId: string, options?: RequestOptions): Promise<{ transfer: OutgoingSiteTransfer | null; plan?: SenderPlanOnTransfer | null; giftCards?: TransferGiftCards | null; courseSales?: string | null }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/transfer`, options }),
    /**
     * Preview a page
     *
     * Returns the HTML of one draft page, by slug, as it would look when published.
     *
     * Token scope: read.
     * Who can call it: Only the site owner.
     * Rate limit: 120 requests per minute per user.
     *
     * `GET /sites/{siteId}/preview/{slug}`
     * @see https://developer.luodastudio.com/api/reference#SitesController_preview
     */
    getPreview: async (siteId: string, slug: string, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/preview/${seg(slug)}`, as: "text", options }),
    /**
     * Publish a site
     *
     * Publishes the current draft so visitors see it. Send a JSON object, even an empty one, with an optional label.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 30 requests per hour per user.
     *
     * `POST /sites/{siteId}/publish`
     * @see https://developer.luodastudio.com/api/reference#SitesController_publishSite
     */
    publish: async (siteId: string, body?: SitesPublishSiteBody, options?: RequestOptions): Promise<{ revisionId: string; publishedAt: string; pages: string[]; url: string }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/publish`, body, options }),
    /**
     * List revisions
     *
     * Lists the site's saved revisions with their labels and dates. A revision is saved each time you publish.
     *
     * Token scope: read.
     *
     * `GET /sites/{siteId}/revisions`
     * @see https://developer.luodastudio.com/api/reference#SitesController_revisions
     */
    listRevisions: async (siteId: string, options?: RequestOptions): Promise<Array<{ id: string; label?: string; createdAt: string; importRedirects?: number; postsIncluded?: boolean }>> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/revisions`, options }),
    /**
     * Turn off the staging link
     *
     * Revokes the private staging link so it stops working.
     *
     * Token scope: write.
     * Who can call it: The site owner or an admin of the site's organization.
     *
     * `DELETE /sites/{siteId}/staging`
     * @see https://developer.luodastudio.com/api/reference#SitesController_revokeStaging
     */
    revokeStaging: async (siteId: string, options?: RequestOptions): Promise<StagingStatus> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/staging`, options }),
    /**
     * Roll back to a revision
     *
     * Replaces the draft with an earlier revision. If that revision saved blog posts, they replace the current posts, so posts written since then are deleted. It keeps no copy of the current draft. Publish afterwards to make it live.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Overwrites data: This call overwrites or deletes existing data.
     * Rate limit: 30 requests per hour per user.
     *
     * `POST /sites/{siteId}/revisions/rollback`
     * @see https://developer.luodastudio.com/api/reference#SitesController_rollback
     */
    rollback: async (siteId: string, body: SitesRollbackBody, options?: RequestOptions): Promise<unknown> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/revisions/rollback`, body, options }),
    /**
     * Save the draft
     *
     * Replaces the site's draft document. Add ?expectedVersion=N to save only if nobody saved since you read it. If someone did, you get 409 DRAFT_CONFLICT.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     * Rate limit: 180 requests per minute per user.
     *
     * `PUT /sites/{siteId}/draft`
     * @see https://developer.luodastudio.com/api/reference#SitesController_saveDraft
     */
    saveDraft: async (siteId: string, body?: SitesSaveDraftBody, query?: { expectedVersion?: QueryValue; force?: QueryValue }, options?: RequestOptions): Promise<{ document?: unknown; draftVersion?: number }> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/draft`, body, query, options }),
    /**
     * Schedule a publish
     *
     * Sets a date and time, in the at field, when the site publishes itself.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     *
     * `POST /sites/{siteId}/schedule-publish`
     * @see https://developer.luodastudio.com/api/reference#SitesController_schedulePublish
     */
    schedulePublish: async (siteId: string, body?: SitesSchedulePublishBody, options?: RequestOptions): Promise<{ scheduledPublishAt: string | null }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/schedule-publish`, body, options }),
    /**
     * Set the site password
     *
     * Puts the whole site behind a password, or removes it when you send an empty password.
     *
     * Token scope: write.
     * Who can call it: The site owner or an admin of the site's organization.
     *
     * `PUT /sites/{siteId}/access`
     * @see https://developer.luodastudio.com/api/reference#SitesController_setAccess
     */
    setSiteAccess: async (siteId: string, body?: SitesSetAccessBody, options?: RequestOptions): Promise<{ protected: boolean }> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/access`, body, options }),
    /**
     * Set the captcha secret
     *
     * Stores the server-side secret for the captcha on the site's forms. Send an empty secret to clear it.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `PUT /sites/{siteId}/captcha-secret`
     * @see https://developer.luodastudio.com/api/reference#SitesController_setCaptchaSecret
     */
    setSiteCaptchaSecret: async (siteId: string, body?: SitesSetCaptchaSecretBody, options?: RequestOptions): Promise<{ configured: boolean }> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/captcha-secret`, body, options }),
    /**
     * Set maintenance mode
     *
     * Turns maintenance mode on or off, with an optional message for visitors.
     *
     * Token scope: write.
     * Who can call it: The site owner or an admin of the site's organization.
     *
     * `PUT /sites/{siteId}/maintenance`
     * @see https://developer.luodastudio.com/api/reference#SitesController_setMaintenance
     */
    setMaintenance: async (siteId: string, body?: SitesSetMaintenanceBody, options?: RequestOptions): Promise<{ enabled: boolean; message: string }> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/maintenance`, body, options }),
    /**
     * Set page access
     *
     * Makes one page public, password protected or members only. A course lesson answers 409 with code PAGE_MANAGED_BY_COURSES, because Courses decides who can read it, so remove it from the course to change its access.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access or Content role.
     *
     * `PUT /sites/{siteId}/pages/{pageId}/access`
     * @see https://developer.luodastudio.com/api/reference#SitesController_setPageAccess
     */
    setPageAccess: async (siteId: string, pageId: string, body?: SitesSetPageAccessBody, options?: RequestOptions): Promise<{ pageId: string; slug: string; mode: string; hasPassword: boolean; requiredTierIds: string[] }> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/pages/${seg(pageId)}/access`, body, options }),
    /**
     * Update site settings
     *
     * Updates the site's settings. Each top-level key you send replaces that whole key, so send complete sub-objects.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 180 requests per minute per user.
     *
     * `PUT /sites/{siteId}/settings`
     * @see https://developer.luodastudio.com/api/reference#SitesController_updateSettings
     */
    updateSettings: async (siteId: string, body?: SitesUpdateSettingsBody, options?: RequestOptions): Promise<unknown> =>
      t.send({ method: "PUT", path: `/sites/${seg(siteId)}/settings`, body, options }),
    /**
     * Add or change a redirect
     *
     * Adds a redirect, or changes one when you send its id. Paths start with a single slash; statusCode is 301 (default), 302, 307 or 308. The live site uses the change straight away, so you don't need to publish.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/redirects`
     * @see https://developer.luodastudio.com/api/reference#SitesController_upsertRedirect
     */
    upsertRedirect: async (siteId: string, body?: SitesUpsertRedirectBody, options?: RequestOptions): Promise<Redirect> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/redirects`, body, options }),
    /**
     * Get site usage
     *
     * Returns plan usage for a site: media storage, page views in the last 30 days, sites against the plan limit, and newsletter emails this month.
     *
     * Token scope: read.
     * Rate limit: 300 requests per hour per user.
     *
     * `GET /sites/{siteId}/usage`
     * @see https://developer.luodastudio.com/api/reference#SitesController_usage
     */
    getUsage: async (siteId: string, options?: RequestOptions): Promise<{ media: { usedBytes: number; quotaBytes: number; pct: number; approaching: boolean }; pageviews: { periodDays: number; count: number }; sites: { used: number; limit: number }; newsletter: NewsletterUsage }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/usage`, options }),
    /**
     * List sites waiting for you
     *
     * Lists the site transfers other owners have sent you that you haven't accepted or declined yet. Each one says whether your plan has room for the site, and if not, whether you can upgrade to Pro or replace your current site. Accepting and declining need a signed-in session.
     *
     * Token scope: read.
     *
     * `GET /site-transfers`
     * @see https://developer.luodastudio.com/api/reference#SiteTransfersController_incoming
     */
    listIncomingTransfers: async (options?: RequestOptions): Promise<{ transfers: IncomingSiteTransfer[] }> =>
      t.send({ method: "GET", path: `/site-transfers`, options }),
  },
  stock: {
    /**
     * Import a stock photo
     *
     * Copies a stock photo into the site's media library and returns the new media item, with the photo's description as its alt text, its tags and the folder Stock photos. Importing the same photo again returns the copy already in the library. The file counts against the site's media storage.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     * Rate limit: 120 requests per hour per user.
     *
     * `POST /sites/{siteId}/stock/{stockId}/import`
     * @see https://developer.luodastudio.com/api/reference#StockController_importPhoto
     */
    importPhoto: async (siteId: string, stockId: string, options?: RequestOptions): Promise<MediaItem> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/stock/${seg(stockId)}/import`, options }),
    /**
     * Search stock photos
     *
     * Searches the library of free stock photos, all CC0 or public domain. Send ?q= for words to match against tags and titles, ?tag= for one exact tag and ?orientation= with landscape, portrait or square. Send ?limit= (1 to 60, default 24) and ?offset= to page; the response has items, total, limit and offset. Each photo carries a thumbUrl and a mediumUrl for previews.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access, Content or Blog only role.
     *
     * `GET /stock/photos`
     * @see https://developer.luodastudio.com/api/reference#StockController_search
     */
    searchPhotos: async (query?: { limit?: QueryValue; offset?: QueryValue; orientation?: QueryValue; q?: QueryValue; tag?: QueryValue }, options?: RequestOptions): Promise<{ items: Array<{ id: string; title: string; altText: string; tags: string[]; width: number; height: number; orientation: "landscape" | "portrait" | "square"; source: string; creator?: string; sourceUrl: string; thumbUrl: string; mediumUrl: string }>; total: number; limit: number; offset: number }> =>
      t.send({ method: "GET", path: `/stock/photos`, query, options }),
    /**
     * Every item from `searchPhotos`, fetched page by page.
     *
     * Pages of 60 by default. Stop early by breaking out of the loop.
     *
     * @see https://developer.luodastudio.com/api/reference#StockController_search
     */
    iteratePhotos: (query?: Omit<{ limit?: QueryValue; offset?: QueryValue; orientation?: QueryValue; q?: QueryValue; tag?: QueryValue }, "limit" | "offset">, options?: PageOptions): AsyncIterable<Extract<{ items: Array<{ id: string; title: string; altText: string; tags: string[]; width: number; height: number; orientation: "landscape" | "portrait" | "square"; source: string; creator?: string; sourceUrl: string; thumbUrl: string; mediumUrl: string }>; total: number; limit: number; offset: number }, { items: unknown }>["items"][number]> =>
      paginate((page) => t.send({ method: "GET", path: `/stock/photos`, query: { ...query, ...page }, options }), { style: "offset", items: "items", pageSize: 60 }, options),
  },
  support: {
    /**
     * Reply on a support ticket
     *
     * Adds a message to one of your tickets.
     *
     * Token scope: write.
     * Rate limit: 60 requests per hour per user.
     *
     * `POST /support/tickets/{id}/messages`
     * @see https://developer.luodastudio.com/api/reference#SupportController_addMessage
     */
    replyToTicket: async (id: string, body: SupportAddMessageBody, options?: RequestOptions): Promise<TicketThread> =>
      t.send({ method: "POST", path: `/support/tickets/${seg(id)}/messages`, body, options }),
    /**
     * Close a support ticket
     *
     * Closes one of your tickets.
     *
     * Token scope: write.
     *
     * `POST /support/tickets/{id}/close`
     * @see https://developer.luodastudio.com/api/reference#SupportController_closeTicket
     */
    closeTicket: async (id: string, options?: RequestOptions): Promise<{ ok: boolean; id: string; status: "closed" }> =>
      t.send({ method: "POST", path: `/support/tickets/${seg(id)}/close`, options }),
    /**
     * Open a support ticket
     *
     * Opens a ticket with the luodastudio team, with an optional site and attachment.
     *
     * Token scope: write.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /support/tickets`
     * @see https://developer.luodastudio.com/api/reference#SupportController_createTicket
     */
    createTicket: async (body: SupportCreateTicketBody, options?: RequestOptions): Promise<TicketThread> =>
      t.send({ method: "POST", path: `/support/tickets`, body, options }),
    /**
     * Get a support ticket
     *
     * Returns one of your tickets with its messages.
     *
     * Token scope: read.
     * Rate limit: 300 requests per hour per user.
     *
     * `GET /support/tickets/{id}`
     * @see https://developer.luodastudio.com/api/reference#SupportController_getTicket
     */
    getSupportTicket: async (id: string, options?: RequestOptions): Promise<TicketThread> =>
      t.send({ method: "GET", path: `/support/tickets/${seg(id)}`, options }),
    /**
     * List support tickets
     *
     * Lists your support tickets.
     *
     * Token scope: read.
     * Rate limit: 300 requests per hour per user.
     *
     * `GET /support/tickets`
     * @see https://developer.luodastudio.com/api/reference#SupportController_listTickets
     */
    listSupportTickets: async (options?: RequestOptions): Promise<Ticket[]> =>
      t.send({ method: "GET", path: `/support/tickets`, options }),
    /**
     * Send a feature request
     *
     * Sends an idea for luodastudio to the team.
     *
     * Token scope: write.
     * Rate limit: 10 requests per hour per user.
     *
     * `POST /support/feature-requests`
     * @see https://developer.luodastudio.com/api/reference#SupportController_submitFeatureRequest
     */
    submitFeatureRequest: async (body: SupportSubmitFeatureRequestBody, options?: RequestOptions): Promise<TicketThread> =>
      t.send({ method: "POST", path: `/support/feature-requests`, body, options }),
    /**
     * Download a ticket attachment
     *
     * Downloads a file attached to one of your tickets.
     *
     * Token scope: read.
     * Rate limit: 300 requests per hour per user.
     *
     * `GET /support/files/{fileId}/{filename}`
     * @see https://developer.luodastudio.com/api/reference#SupportController_ticketFile
     */
    getTicketFile: async (fileId: string, filename: string, options?: RequestOptions): Promise<Blob> =>
      t.send({ method: "GET", path: `/support/files/${seg(fileId)}/${seg(filename)}`, as: "blob", options }),
    /**
     * Upload a screenshot
     *
     * Uploads an image, in a multipart field named file, and returns its url to send as attachmentUrl on a ticket.
     *
     * Token scope: write.
     * Rate limit: 40 requests per hour per user.
     *
     * `POST /support/screenshots`
     * @see https://developer.luodastudio.com/api/reference#SupportController_uploadScreenshot
     */
    uploadSupportScreenshot: async (body: SupportUploadScreenshotBody | FormData, options?: RequestOptions): Promise<{ id: string; url: string; filename: string; mimeType: string; bytes: number }> =>
      t.send({ method: "POST", path: `/support/screenshots`, multipart: body, options }),
  },
  themes: {
    /**
     * Apply a theme
     *
     * Applies a catalog theme version to the site's draft. Set includeStarterContent to also add its starter pages. Only the site owner can apply a different theme, but collaborators can update the theme the site already uses.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per hour per user.
     *
     * `POST /sites/{siteId}/themes/apply`
     * @see https://developer.luodastudio.com/api/reference#ThemesController_apply
     */
    applyTheme: async (siteId: string, body: ThemesApplyBody, options?: RequestOptions): Promise<{ document: unknown; theme: { slug: string; version: string; name: string }; starterPages: { added: string[]; skipped: string[] }; missingPlugins: ThemeRequiredPlugin[] }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/themes/apply`, body, options }),
    /**
     * Export the site's theme
     *
     * Downloads the site's current theme as a zip.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/themes/export`
     * @see https://developer.luodastudio.com/api/reference#ThemesController_exportCurrentTheme
     */
    exportCurrentTheme: async (siteId: string, options?: RequestOptions): Promise<Blob> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/themes/export`, as: "blob", options }),
    /**
     * Suggest a theme from a website
     *
     * Reads a public web page and suggests design tokens and a layout. Nothing is saved.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 15 requests per hour per user.
     *
     * `POST /sites/{siteId}/themes/extract-from-url`
     * @see https://developer.luodastudio.com/api/reference#ThemesController_extractFromUrl
     */
    extractFromUrl: async (siteId: string, body: ThemesExtractFromUrlBody, options?: RequestOptions): Promise<{ tokens: Partial<Record<"background" | "foreground" | "muted" | "accent" | "border" | "fontDisplay" | "fontBody" | "maxWidth", string>>; layoutHtml: string; notes: string[]; sourceUrl: string }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/themes/extract-from-url`, body, options }),
    /**
     * List your themes
     *
     * Lists the theme versions you submitted and their review status.
     *
     * Token scope: read.
     *
     * `GET /themes/mine`
     * @see https://developer.luodastudio.com/api/reference#ThemesController_mine
     */
    listMySubmissions: async (options?: RequestOptions): Promise<MyThemeSubmission[]> =>
      t.send({ method: "GET", path: `/themes/mine`, options }),
    /**
     * Submit a theme as JSON
     *
     * Submits a theme from JSON fields (tokens, CSS and layout) instead of a zip.
     *
     * Token scope: write.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /themes/submit`
     * @see https://developer.luodastudio.com/api/reference#ThemesController_submit
     */
    submitTheme: async (body: ThemesSubmitBody, options?: RequestOptions): Promise<ThemeCatalogEntry> =>
      t.send({ method: "POST", path: `/themes/submit`, body, options }),
    /**
     * Submit a theme
     *
     * Uploads a theme zip, in a multipart field named file, for review in the theme catalog.
     *
     * Token scope: write.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /themes/submit-package`
     * @see https://developer.luodastudio.com/api/reference#ThemesController_submitPackage
     */
    submitPackage: async (body: ThemesSubmitPackageBody | FormData, options?: RequestOptions): Promise<ThemeCatalogEntry & { warnings?: string[] }> =>
      t.send({ method: "POST", path: `/themes/submit-package`, multipart: body, options }),
    /**
     * Update a theme listing
     *
     * Changes the catalog listing text, links and images for a theme you published.
     *
     * Token scope: write.
     *
     * `PATCH /themes/{slug}/listing`
     * @see https://developer.luodastudio.com/api/reference#ThemesController_updateListing
     */
    updateListing: async (slug: string, body?: ThemesUpdateListingBody, options?: RequestOptions): Promise<MarketplaceListing> =>
      t.send({ method: "PATCH", path: `/themes/${seg(slug)}/listing`, body, options }),
    /**
     * Upload a private theme
     *
     * Uploads a theme zip, in a multipart field named file, for this site only and applies it. Add ?includeStarterContent=1 to add its starter pages. Only the site owner can upload one. When a collaborator saves from Theme Studio (?studio=1), the API accepts it only as an edit of the private theme the site already uses.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /sites/{siteId}/themes/upload`
     * @see https://developer.luodastudio.com/api/reference#ThemesController_uploadCustom
     */
    uploadCustomTheme: async (siteId: string, body: ThemesUploadCustomBody | FormData, query?: { includeStarterContent?: QueryValue; studio?: QueryValue }, options?: RequestOptions): Promise<{ document: unknown; theme: { slug: string; version: string; name: string }; starterPages: { added: string[]; skipped: string[] }; missingPlugins: ThemeRequiredPlugin[] }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/themes/upload`, multipart: body, query, options }),
  },
  webhooks: {
    /**
     * Create a webhook
     *
     * Adds an https endpoint for the events you list, or for every event when events is empty. The response includes the signing secret, and this is the only time you see it.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `POST /sites/{siteId}/webhooks`
     * @see https://developer.luodastudio.com/api/reference#WebhooksController_create
     */
    createWebhook: async (siteId: string, body: WebhooksCreateBody, options?: RequestOptions): Promise<WebhookEndpoint & { secret: string }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/webhooks`, body, options }),
    /**
     * List webhook deliveries
     *
     * Lists recent deliveries with status, attempts and the response code. Add ?endpointId= for one endpoint.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/webhooks/deliveries`
     * @see https://developer.luodastudio.com/api/reference#WebhooksController_deliveries
     */
    listDeliveries: async (siteId: string, query?: { endpointId?: QueryValue }, options?: RequestOptions): Promise<{ deliveries: WebhookDelivery[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/webhooks/deliveries`, query, options }),
    /**
     * List webhook events
     *
     * Lists the event names you can subscribe a webhook to.
     *
     * Token scope: read.
     *
     * `GET /sites/{siteId}/webhooks/events`
     * @see https://developer.luodastudio.com/api/reference#WebhooksController_events
     */
    listEvents: async (siteId: string, options?: RequestOptions): Promise<{ events: string[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/webhooks/events`, options }),
    /**
     * List webhooks
     *
     * Lists the site's webhook endpoints, without their secrets.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `GET /sites/{siteId}/webhooks`
     * @see https://developer.luodastudio.com/api/reference#WebhooksController_list
     */
    listWebhooks: async (siteId: string, options?: RequestOptions): Promise<{ endpoints: WebhookEndpoint[] }> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/webhooks`, options }),
    /**
     * Delete a webhook
     *
     * Removes a webhook endpoint.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `DELETE /sites/{siteId}/webhooks/{id}`
     * @see https://developer.luodastudio.com/api/reference#WebhooksController_remove
     */
    deleteWebhook: async (siteId: string, id: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "DELETE", path: `/sites/${seg(siteId)}/webhooks/${seg(id)}`, options }),
    /**
     * Rotate a webhook secret
     *
     * Makes a new signing secret and returns it once. The old secret stops working.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 20 requests per hour per user.
     *
     * `POST /sites/{siteId}/webhooks/{id}/rotate-secret`
     * @see https://developer.luodastudio.com/api/reference#WebhooksController_rotateSecret
     */
    rotateWebhookSecret: async (siteId: string, id: string, options?: RequestOptions): Promise<WebhookEndpoint & { secret: string }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/webhooks/${seg(id)}/rotate-secret`, options }),
    /**
     * Send a test event
     *
     * Sends a signed ping event to the endpoint.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 30 requests per hour per user.
     *
     * `POST /sites/{siteId}/webhooks/{id}/test`
     * @see https://developer.luodastudio.com/api/reference#WebhooksController_test
     */
    testWebhook: async (siteId: string, id: string, options?: RequestOptions): Promise<{ ok: boolean }> =>
      t.send({ method: "POST", path: `/sites/${seg(siteId)}/webhooks/${seg(id)}/test`, options }),
    /**
     * Update a webhook
     *
     * Changes a webhook's URL or events, or pauses it with active set to false.
     *
     * Token scope: write.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     *
     * `PATCH /sites/{siteId}/webhooks/{id}`
     * @see https://developer.luodastudio.com/api/reference#WebhooksController_update
     */
    updateWebhook: async (siteId: string, id: string, body?: WebhooksUpdateBody, options?: RequestOptions): Promise<WebhookEndpoint> =>
      t.send({ method: "PATCH", path: `/sites/${seg(siteId)}/webhooks/${seg(id)}`, body, options }),
  },
  wishlist: {
    /**
     * Get the wishlist demand report
     *
     * Returns, for every product a shopper has saved, how many shoppers saved it, how many of them saved it in the last 30 days and how many bought it after saving it, with the product's title, whether it is live and whether it is in stock, plus the number of shoppers with a saved list and of saved items. It returns counts only, never a shopper's name, email or list. Lists a guest keeps in their browser are counted once they sign in. Purchases are matched for the 500 shoppers who saved most recently, and purchaseMatchLimited says when there were more. The Wishlist app must be installed on the site.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/wishlist/report`
     * @see https://developer.luodastudio.com/api/reference#WishlistController_report
     */
    getReport: async (siteId: string, options?: RequestOptions): Promise<WishlistDemandReport> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/wishlist/report`, options }),
    /**
     * Export the wishlist demand report
     *
     * Downloads the wishlist demand report as CSV with one row per saved product: product, status, in stock, saved by, saved in the last 30 days and bought after saving. The Wishlist app must be installed on the site.
     *
     * Token scope: read.
     * Who can call it: The site owner, organization admins, and collaborators with the Full access role.
     * Rate limit: 60 requests per minute per user.
     *
     * `GET /sites/{siteId}/wishlist/report.csv`
     * @see https://developer.luodastudio.com/api/reference#WishlistController_reportCsv
     */
    exportReport: async (siteId: string, options?: RequestOptions): Promise<string> =>
      t.send({ method: "GET", path: `/sites/${seg(siteId)}/wishlist/report.csv`, as: "text", options }),
  },
  };
}

export type Resources = ReturnType<typeof resources>;
