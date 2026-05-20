window.appsOverrides = {
  QuickbutikPopups: {
    config: {
      style: {
        popup: {
          titleClasses: 'font-heading text-h1 mb-4',
          buttonClasses:
            'mt-8 inline-block bg-black hover:bg-orange-400 font-bold font-heading py-4 px-8 text-white',
          inputClasses:
            'w-full mt-8 m-0 px-2 py-5 text-center bg-card text-body border border-gray-300 hover-opacity focus:ring-transparent focus:outline-none bg-gray-100 text-black',
        },
      },
    },
  },

  QuickbutikRibbons: {
    config: {
      productItems: {
        productItemSelector: '[data-qb-selector="product-item"]',
      },
      productPage: {
        productSelector:
          '[data-qb-selector="product"], [data-qb-selector="product-item"]',
        appsContainer: '[data-qb-selector="product-apps-ribbon"]',
      },
      style: {
        ribbons: {
          classic: {
            textClasses: 'text-sm font-bold',
          },
          rectangle: {
            paddingX: 16,
            paddingY: 8,
            offsetY: 15,
            offsetX: 15,
            borderRadius: 2,
            textClasses: 'text-sm font-bold',
          },
          circle: {
            paddingY: 4,
            offsetX: 12,
          },
        },
      },
    },
  },

  QuickbutikWishlist: {
    config: {
      productItems: {
        showWishlistIcons: true,
        productItemSelector: '[data-qb-selector="product-item-wishlist"]',
        position: 'right', // 'left' | 'right'
        x: null,
        y: null,
        linkClasses:
          'block text-body transition duration-default hover-opacity',
        iconSize: null,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>`,
      },
      productPage: {
        appsContainer: '[data-qb-selector="product-apps-wishlist"]',
        buttonText: `
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
          <span></span>
          `,
        buttonClasses:
          'inline-block border border-foreground button-rounding bg-transparent cursor-pointer hover-opacity focus:ring-transparent focus:outline-none items-center justify-center font-bold button-py px-4 ml-2 transition duration-default',
      },
      removeButton: {
        classNames:
          'absolute z-10 top-0 right-0 text-body opacity-50 p-3 transition duration-default hover:text-red-700 hover:opacity-100',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>`,
      },
    },
  },

  QuickbutikProductWatch: {
    config: {
      button: {
        appsContainer: '[data-qb-selector="product-apps-productwatch"]',
        buttonClasses:
          'block cursor-pointer bg-primary text-center button-text-primary font-bold button-py px-2 mt-4 button-rounding transition duration-default hover-opacity',
      },
      modal: {
        titleClasses: 'font-heading text-h1 font-bold mb-4',
        inputClasses:
          'w-full mt-8 m-0 px-2 py-5 text-center input-bg input-text input-rounding border-0 focus:ring-transparent focus:outline-none',
        inputPlaceholder: '',
        submitButtonClasses:
          'block w-full border border-foreground button-rounding mt-8 inline-block hover-opacity focus:ring-transparent focus:outline-none font-bold button-py button-px transition duration-default',
        containerClasses: 'flex flex-col items-center justify-center',
      },
    },
  },

  QuickbutikProductSort: {
    config: {
      styling: {
        sortElementClasses:
          'appearance-none cursor-pointer bg-white input-rounding px-4 py-2 pr-10 border border-gray-300 block w-full focus:outline-none',
      },
    },
  },

  QuickbutikProductFilter: {
    config: {
      styling: {
        filterElementClasses:
          'appearance-none cursor-pointer bg-white input-rounding px-4 py-2 pr-10 border border-gray-300 block w-full focus:outline-none',
      },
    },
  },

  QuickbutikProductReviews: {
    config: {
      styling: {
        classes: {
          article: 'pb-6 border-b',
          reviewsArticleContainer: 'flex flex-col gap-size overflow-hidden',
          textInput:
            'block w-full input-bg input-text py-2 px-4 mb-4 transition duration-default hover:shadow-sm focus:shadow-sm border rounded input-border placeholder-gray-300 outline-none',
          formSubmitButton:
            'block w-full cursor-pointer bg-primary text-center button-text-primary font-bold button-py button-px button-rounding transition duration-default hover-opacity',
          formErrorMessageContainer: 'text-red-500 font-bold',
          formThankYouMessageContainer: 'flex flex-col gap-size my-12',
          formThankYouMessageLabel: 'text-h4 text-center font-bold',
        },
      },
    },
  },

  QuickbutikProductProperties: {
    config: {
      styling: {
        labelClasses: 'font-semibold mt-2',
        labelErrorClasses: 'text-red-500 ml-1',
        shortTextInputClasses:
          'input-bg input-text input-py input-px mb-2 input-border input-rounding block w-full',
        longTextInputClasses:
          'input-bg input-text input-py input-px mb-2 input-border input-rounding block w-full',
      },
    },
  },

  QuickbutikPreOrder: {
    config: {
      appBoxSelector: '[data-qb-selector="product-apps-preorder-box"]',
    },
  },

  QuickbutikPriceHistory: {
    config: {},
  },
}
