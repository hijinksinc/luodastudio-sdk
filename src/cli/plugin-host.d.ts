import { z } from 'zod';

interface ZipReadLimits {
    maxEntryBytes?: number;
    maxTotalBytes?: number;
    maxEntries?: number;
    entryLimits?: Readonly<Record<string, number>>;
    refuseUnread?: boolean;
    refuseSecondNames?: boolean;
}
declare function readZipEntriesSync(buf: Buffer, limits?: ZipReadLimits): Map<string, Buffer>;

declare const TEMPLATE_TAGS: readonly ["div", "span", "p", "h1", "h2", "h3", "h4", "a", "img", "ul", "ol", "li", "section", "header", "footer", "nav", "time", "address", "blockquote", "figure", "figcaption"];

interface PluginSettingsField {
    type: "string" | "number" | "boolean" | "array" | "object" | "image";
    required?: boolean;
    description?: string;
    items?: "string" | "number" | "boolean" | "object" | "image";
    fields?: Record<string, PluginSettingsField>;
}
declare const pluginManifestSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    version: z.ZodString;
    category: z.ZodDefault<z.ZodEnum<{
        commerce: "commerce";
        content: "content";
        marketing: "marketing";
        social: "social";
        analytics: "analytics";
        media: "media";
        design: "design";
        utility: "utility";
        other: "other";
    }>>;
    platformRange: z.ZodDefault<z.ZodString>;
    templateApi: z.ZodDefault<z.ZodLiteral<1>>;
    permissions: z.ZodDefault<z.ZodArray<z.ZodEnum<{
        network: "network";
        storage: "storage";
        "media:read": "media:read";
    }>>>;
    allowedHosts: z.ZodDefault<z.ZodArray<z.ZodString>>;
    maxBundleBytes: z.ZodDefault<z.ZodNumber>;
    modules: z.ZodDefault<z.ZodArray<z.ZodObject<{
        type: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        settings: z.ZodPrefault<z.ZodRecord<z.ZodString, z.ZodType<PluginSettingsField, unknown, z.core.$ZodTypeInternals<PluginSettingsField, unknown>>>>;
        template: z.ZodType<{
            kind: "el";
            tag: typeof TEMPLATE_TAGS[number];
            attrs?: Record<string, string | {
                bind: string;
            }>;
            children?: (/*elided*/ any | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | {
                    kind: "when";
                    path: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                    otherwise?: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                };
            } | {
                kind: "when";
                path: string;
                template: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any;
                otherwise?: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any;
            })[];
        } | {
            kind: "text";
            value: string | {
                bind: string;
            };
        } | {
            kind: "repeat";
            over: string;
            as: string;
            template: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | {
                    kind: "when";
                    path: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                    otherwise?: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                })[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | /*elided*/ any | {
                kind: "when";
                path: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
                otherwise?: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            };
        } | {
            kind: "when";
            path: string;
            template: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any)[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            } | /*elided*/ any;
            otherwise?: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any)[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            } | /*elided*/ any;
        }, unknown, z.core.$ZodTypeInternals<{
            kind: "el";
            tag: typeof TEMPLATE_TAGS[number];
            attrs?: Record<string, string | {
                bind: string;
            }>;
            children?: (/*elided*/ any | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | {
                    kind: "when";
                    path: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                    otherwise?: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                };
            } | {
                kind: "when";
                path: string;
                template: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any;
                otherwise?: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any;
            })[];
        } | {
            kind: "text";
            value: string | {
                bind: string;
            };
        } | {
            kind: "repeat";
            over: string;
            as: string;
            template: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | {
                    kind: "when";
                    path: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                    otherwise?: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                })[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | /*elided*/ any | {
                kind: "when";
                path: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
                otherwise?: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            };
        } | {
            kind: "when";
            path: string;
            template: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any)[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            } | /*elided*/ any;
            otherwise?: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any)[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            } | /*elided*/ any;
        }, unknown>>;
        clientBundle: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    widgets: z.ZodDefault<z.ZodArray<z.ZodObject<{
        type: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        settings: z.ZodPrefault<z.ZodRecord<z.ZodString, z.ZodType<PluginSettingsField, unknown, z.core.$ZodTypeInternals<PluginSettingsField, unknown>>>>;
        template: z.ZodType<{
            kind: "el";
            tag: typeof TEMPLATE_TAGS[number];
            attrs?: Record<string, string | {
                bind: string;
            }>;
            children?: (/*elided*/ any | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | {
                    kind: "when";
                    path: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                    otherwise?: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                };
            } | {
                kind: "when";
                path: string;
                template: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any;
                otherwise?: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any;
            })[];
        } | {
            kind: "text";
            value: string | {
                bind: string;
            };
        } | {
            kind: "repeat";
            over: string;
            as: string;
            template: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | {
                    kind: "when";
                    path: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                    otherwise?: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                })[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | /*elided*/ any | {
                kind: "when";
                path: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
                otherwise?: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            };
        } | {
            kind: "when";
            path: string;
            template: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any)[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            } | /*elided*/ any;
            otherwise?: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any)[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            } | /*elided*/ any;
        }, unknown, z.core.$ZodTypeInternals<{
            kind: "el";
            tag: typeof TEMPLATE_TAGS[number];
            attrs?: Record<string, string | {
                bind: string;
            }>;
            children?: (/*elided*/ any | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | {
                    kind: "when";
                    path: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                    otherwise?: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                };
            } | {
                kind: "when";
                path: string;
                template: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any;
                otherwise?: /*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any;
            })[];
        } | {
            kind: "text";
            value: string | {
                bind: string;
            };
        } | {
            kind: "repeat";
            over: string;
            as: string;
            template: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | {
                    kind: "when";
                    path: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                    otherwise?: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                })[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | /*elided*/ any | {
                kind: "when";
                path: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
                otherwise?: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            };
        } | {
            kind: "when";
            path: string;
            template: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any)[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            } | /*elided*/ any;
            otherwise?: {
                kind: "el";
                tag: typeof TEMPLATE_TAGS[number];
                attrs?: Record<string, string | {
                    bind: string;
                }>;
                children?: (/*elided*/ any | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | {
                    kind: "repeat";
                    over: string;
                    as: string;
                    template: /*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any;
                } | /*elided*/ any)[];
            } | {
                kind: "text";
                value: string | {
                    bind: string;
                };
            } | {
                kind: "repeat";
                over: string;
                as: string;
                template: {
                    kind: "el";
                    tag: typeof TEMPLATE_TAGS[number];
                    attrs?: Record<string, string | {
                        bind: string;
                    }>;
                    children?: (/*elided*/ any | {
                        kind: "text";
                        value: string | {
                            bind: string;
                        };
                    } | /*elided*/ any | /*elided*/ any)[];
                } | {
                    kind: "text";
                    value: string | {
                        bind: string;
                    };
                } | /*elided*/ any | /*elided*/ any;
            } | /*elided*/ any;
        }, unknown>>;
        clientBundle: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    listing: z.ZodPrefault<z.ZodObject<{
        authorDisplayName: z.ZodDefault<z.ZodString>;
        tagline: z.ZodDefault<z.ZodString>;
        homepageUrl: z.ZodOptional<z.ZodString>;
        supportUrl: z.ZodOptional<z.ZodString>;
        docsUrl: z.ZodOptional<z.ZodString>;
        iconPath: z.ZodOptional<z.ZodString>;
        screenshotPaths: z.ZodDefault<z.ZodArray<z.ZodString>>;
        changelog: z.ZodDefault<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
type PluginManifest = z.infer<typeof pluginManifestSchema>;

interface ParsedPluginBundle {
    manifest: PluginManifest;
    files: Map<string, Buffer>;
    contentHash: string;
    zipBytes: Buffer;
}
declare function parsePluginBundle(zipBuf: Buffer, maxBytes?: number): ParsedPluginBundle;

type AnalysisSeverity = "error" | "warning";
interface AnalysisFinding {
    severity: AnalysisSeverity;
    code: string;
    message: string;
    path?: string;
}
interface BundleAnalysis {
    ok: boolean;
    findings: AnalysisFinding[];
    pluginId: string;
    version: string;
    contentHash: string;
    fileCount: number;
    uncompressedBytes: number;
}
declare function analyzePluginBundle(parsed: ParsedPluginBundle): BundleAnalysis;

export { analyzePluginBundle, parsePluginBundle, readZipEntriesSync };
