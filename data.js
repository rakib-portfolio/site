/* =========================================================================
   data.js — content & configuration
   Products, posts, template demos, the site search index and the quote
   estimator. Edit text/prices here; the pages read from these values.
   ========================================================================= */

/* Shop products. p = price in USD (0 = free). */
const PRODUCTS = [
  {
    "id": "cost-sheet",
    "t": "Cost Sheet Template",
    "d": "Production cost sheet: material, labour and overhead.",
    "f": "Excel",
    "c": "Excel",
    "p": 9,
    "img": "cost"
  },
  {
    "id": "mis-report",
    "t": "Monthly MIS Report Template",
    "d": "Budget vs actual, variance and summary dashboard.",
    "f": "Excel / Google Sheets",
    "c": "Excel",
    "p": 12,
    "img": "reports"
  },
  {
    "id": "stock-register",
    "t": "Stock & Inventory Register",
    "d": "Stock in/out, balance and valuation sheet.",
    "f": "Excel",
    "c": "Excel",
    "p": 8,
    "img": "cost"
  },
  {
    "id": "qb-xero-guide",
    "t": "QuickBooks & Xero Starter Guide",
    "d": "Step-by-step guide for freelance bookkeepers.",
    "f": "PDF",
    "c": "Guide",
    "p": 15,
    "img": "cloud"
  },
  {
    "id": "portfolio-template",
    "t": "Portfolio Website Template",
    "d": "HTML, CSS, Bootstrap and WordPress-ready files.",
    "f": "HTML / CSS / JS",
    "c": "Website",
    "p": 19,
    "img": "web"
  },
  {
    "id": "free-budget",
    "t": "Free Budget vs Actual Sheet",
    "d": "Try a template before you buy.",
    "f": "Excel",
    "c": "Free",
    "p": 0,
    "img": "reports"
  }
];

/* Template demo collections shown in Gallery. */
const DEMOS = {
  "portfolio": {
    "title": "Portfolio Websites",
    "items": [
      {
        "id": "pf-aurora",
        "t": "Aurora Minimal",
        "d": "Clean light portfolio with indigo gradient hero.",
        "p": 29,
        "u": "demos/pf-aurora.html"
      },
      {
        "id": "pf-neon",
        "t": "Neon Dark",
        "d": "Dark futuristic portfolio with glowing accents.",
        "p": 35,
        "u": "demos/pf-neon.html"
      },
      {
        "id": "pf-sunset",
        "t": "Sunset Creative",
        "d": "Warm gradient portfolio with rounded creative style.",
        "p": 39,
        "u": "demos/pf-sunset.html"
      },
      {
        "id": "pf-corporate",
        "t": "Corporate Pro",
        "d": "Trusted blue business-style personal portfolio.",
        "p": 45,
        "u": "demos/pf-corporate.html"
      },
      {
        "id": "pf-editorial",
        "t": "Editorial Serif",
        "d": "Elegant serif portfolio with magazine feel.",
        "p": 49,
        "u": "demos/pf-editorial.html"
      }
    ]
  },
  "wordpress": {
    "title": "WordPress Themes",
    "items": [
      {
        "id": "wp-magazine",
        "t": "Magazine Blog Theme",
        "d": "News and blog theme with post grid and categories.",
        "p": 59,
        "u": "demos/wp-magazine.html"
      },
      {
        "id": "wp-business",
        "t": "Business Corporate Theme",
        "d": "Corporate theme with services, stats and pricing.",
        "p": 69,
        "u": "demos/wp-business.html"
      },
      {
        "id": "wp-shop",
        "t": "Shop Starter Theme",
        "d": "WooCommerce-ready store theme with product tiles.",
        "p": 79,
        "u": "demos/wp-shop.html"
      },
      {
        "id": "wp-agency",
        "t": "Creative Agency Theme",
        "d": "Bold dark agency theme with case study grid.",
        "p": 89,
        "u": "demos/wp-agency.html"
      }
    ]
  },
  "ui": {
    "title": "UI Layouts",
    "items": [
      {
        "id": "ui-saas",
        "t": "SaaS Landing",
        "d": "Modern SaaS landing page layout with pricing.",
        "p": 25,
        "u": "demos/ui-saas.html"
      },
      {
        "id": "ui-app",
        "t": "Mobile App Landing",
        "d": "Playful app landing layout with rounded cards.",
        "p": 25,
        "u": "demos/ui-app.html"
      },
      {
        "id": "ui-fintech",
        "t": "Fintech Layout",
        "d": "Dark green finance app layout with stat cards.",
        "p": 29,
        "u": "demos/ui-fintech.html"
      },
      {
        "id": "ui-ecom",
        "t": "E-commerce Layout",
        "d": "Clean product listing and promo layout.",
        "p": 29,
        "u": "demos/ui-ecom.html"
      }
    ]
  },
  "dashboard": {
    "title": "Report Dashboards",
    "items": [
      {
        "id": "db-finance",
        "t": "Finance Dashboard",
        "d": "Revenue, expense and profit overview.",
        "p": 39,
        "u": "demos/db-finance.html"
      },
      {
        "id": "db-sales",
        "t": "Sales Analytics",
        "d": "Orders, conversion and top regions.",
        "p": 39,
        "u": "demos/db-sales.html"
      },
      {
        "id": "db-cost",
        "t": "Cost & Production",
        "d": "Material, labour and overhead tracking.",
        "p": 45,
        "u": "demos/db-cost.html"
      },
      {
        "id": "db-inventory",
        "t": "Inventory Dashboard",
        "d": "Stock levels, movement and reorder alerts.",
        "p": 45,
        "u": "demos/db-inventory.html"
      }
    ]
  }
};

const DEMO_IMG = {
  "portfolio": "web",
  "wordpress": "web",
  "ui": "cloud",
  "dashboard": "reports"
};
const DEMO_PRODUCTS = [];

/* Blog posts (newest first). b = array of paragraph strings. */
const POSTS = [
  {
    "id": "freelance-accounting-pricing",
    "t": "Freelance Accounting Pricing: Hourly, Fixed Fee or Retainer",
    "ex": "Compare hourly, fixed-fee and retainer pricing for freelance accounting work, and learn how to quote each one properly.",
    "cat": "Freelance",
    "date": "2026-11-12",
    "rt": 6,
    "ic": "bi-cash-coin",
    "g": "linear-gradient(135deg,#16a085,#0b5345)",
    "tags": "freelance pricing upwork accounting",
    "b": [
      "Hourly pricing is the easiest to start with and the hardest to grow. It is honest when the work is unpredictable: a messy set of receipts, a rescue job, a system nobody has touched in years. The problem is that it rewards speed with a pay cut. Every improvement you make to a template or a process reduces your own invoice. Use hourly for short diagnostic work, and tell the client that the first job is quoted that way because the condition of the books is unknown.",
      "Fixed fees suit repeatable work with a defined edge: a cost sheet build, a chart of accounts, a five-page website. Price the outcome, not the hours you hope to spend. Estimate the work in half-day blocks, add one block for review and one for the questions you will be asked twice, then multiply by your target day rate. Write the scope in the quote, including what counts as an extra, so a request for a new report becomes a change order rather than a favour.",
      "A retainer works when the client needs you every month: bookkeeping, reconciliation, the management report. Charge a flat amount for a defined volume — say, up to 150 transactions and one report pack — and list the overage rate. Review it after three months, because the first month is never typical. A retainer also gives you a floor of predictable income, which matters more than a high hourly rate if you are building a practice alongside a full-time job.",
      "Whichever model you use, quote in the client's currency and state the payment terms in the same message: half up front, half on delivery, or monthly in advance. Ask about the software they already use, because a client on QuickBooks Online takes less set-up than one sending photographs of receipts. And keep a simple log of hours for the first three fixed-fee jobs in any new category. It tells you, without guessing, whether the price you quoted was right."
    ]
  },
  {
    "id": "cost-sheet-basics",
    "t": "Cost Sheet Basics: A Simple Guide to Production Costing",
    "ex": "Learn how to list material, labour and overhead in one clear cost sheet.",
    "cat": "Accounting",
    "date": "2026-11-05",
    "rt": 6,
    "ic": "bi-calculator",
    "g": "linear-gradient(135deg,#3daee9,#1b4f8a)",
    "tags": "cost sheet costing excel",
    "b": [
      "A cost sheet summarises the cost of producing a product: direct material, direct labour and factory overhead, added up per unit or per batch. Start by listing every material used, then labour hours, then allocate overhead on a consistent basis.",
      "Review the sheet every month and compare it with actual figures. Differences usually point to waste, price changes or an overhead rate that needs updating."
    ]
  },
  {
    "id": "html-to-wordpress-theme",
    "t": "From HTML to WordPress: Turning a Static Design into a Theme",
    "ex": "Split your design into header, footer and templates, then make it dynamic.",
    "cat": "Web Development",
    "date": "2026-10-28",
    "rt": 8,
    "ic": "bi-wordpress",
    "g": "linear-gradient(135deg,#27ae60,#0e6b4a)",
    "tags": "wordpress theme php html",
    "b": [
      "A static HTML design becomes a WordPress theme by splitting it into header.php, footer.php and template files, then replacing fixed content with template tags and loops.",
      "Load CSS and JavaScript with wp_enqueue_style and wp_enqueue_script, and build menus with wp_nav_menu so the owner can manage them from the dashboard."
    ]
  },
  {
    "id": "excel-dashboard-for-managers",
    "t": "Build a One-Screen Excel Dashboard Managers Actually Read",
    "ex": "Design an Excel dashboard that fits one screen: four headline numbers, a trend line and no scrolling at all.",
    "cat": "Excel",
    "date": "2026-10-24",
    "rt": 8,
    "ic": "bi-graph-up-arrow",
    "g": "linear-gradient(135deg,#f39c12,#b9530a)",
    "tags": "excel dashboard kpi mis report",
    "b": [
      "A dashboard is not a workbook tab full of charts. It is the one screen a manager opens on a Monday to answer four questions: are we ahead or behind, where, why, and what should I do next. If the reader has to scroll or filter before seeing the answer, the layout is talking louder than the numbers. Start with the decisions the screen must support, then choose the numbers. Most management reports need six figures at most.",
      "Build it from three layers. First, a clean data table with one row per transaction and no merged cells. Second, a small summary block using SUMIFS and COUNTIFS keyed to a month and a department. Third, the dashboard sheet that reads only from those summary cells. When the data table is sorted by date and formatted as an Excel Table, new rows extend the formulas automatically and the summary stays correct without manual editing.",
      "Choose chart types that answer a question, not ones that look busy. A column chart compares months; a line chart shows direction; a bar chart ranks categories where the names are long. One trend line with a budget line beside it is usually enough. Drop gridlines, drop the legend when there is only one series, and label the final point in words. Numbers on a dashboard should be large, right-aligned and formatted to the same decimals as the management pack.",
      "Protect the layout, not the reader. Freeze the header row, lock the formula cells and leave only the month selector and any entry cells editable. Add a check cell that compares the dashboard total with the ledger total and shows OK or a difference. Test the file by adding a row of dummy data, refreshing, and confirming every number moves. If it does not, fix the ranges before the file reaches anyone's inbox."
    ]
  },
  {
    "id": "quickbooks-vs-xero",
    "t": "QuickBooks vs Xero: Which Is Better for Freelancers?",
    "ex": "A practical way to choose cloud accounting software for your clients.",
    "cat": "Accounting",
    "date": "2026-10-19",
    "rt": 5,
    "ic": "bi-cloud-check",
    "g": "linear-gradient(135deg,#e67e22,#a8431a)",
    "tags": "quickbooks xero cloud bookkeeping",
    "b": [
      "Both QuickBooks Online and Xero cover invoicing, bank feeds and reports. The better choice depends on your country, pricing plans, the features you need and what your clients already use.",
      "Check each product's current pricing and regional availability on its official website before deciding, because plans change often."
    ]
  },
  {
    "id": "working-abroad",
    "t": "Building an International Career Profile, Step by Step",
    "ex": "A focused CV, a matching LinkedIn page and a clear list of target countries.",
    "cat": "Career",
    "date": "2026-10-05",
    "rt": 7,
    "ic": "bi-compass",
    "g": "linear-gradient(135deg,#9b59b6,#4a235a)",
    "tags": "job abroad cv linkedin",
    "b": [
      "Start with a clear profile: a focused CV, a LinkedIn page that matches it, and a short list of target countries and roles. Research visa and work permit rules on official government sites.",
      "Apply consistently, track every application, and keep improving a skill employers in your target market ask for."
    ]
  },
  {
    "id": "on-page-seo-checklist",
    "t": "On-Page SEO Checklist for Every New Page",
    "ex": "Titles, headings, links and speed: the basics to check before publishing.",
    "cat": "Web Development",
    "date": "2026-09-22",
    "rt": 4,
    "ic": "bi-search",
    "g": "linear-gradient(135deg,#e74c3c,#8e2a20)",
    "tags": "seo google ranking",
    "b": [
      "Good on-page SEO begins with one clear topic per page. Use a descriptive title and meta description, a single H1, readable URLs and headings that follow the structure of the content.",
      "Add useful internal links, compress images, give them alt text and make sure the page loads quickly on mobile."
    ]
  },
  {
    "id": "inventory-valuation-methods",
    "t": "Inventory Valuation: FIFO, Weighted Average and When to Use Each",
    "ex": "Pick FIFO or weighted average deliberately: the method decides closing stock value, reported cost and gross margin for the year.",
    "cat": "Accounting",
    "date": "2026-09-18",
    "rt": 7,
    "ic": "bi-boxes",
    "g": "linear-gradient(135deg,#8e44ad,#4a235a)",
    "tags": "inventory valuation fifo weighted average",
    "b": [
      "Inventory valuation decides what closing stock is worth and what cost of goods sold contains. Under FIFO, the oldest purchase price leaves first, so closing stock sits close to the latest buying price. Under weighted average, every purchase is pooled and each unit carries the same blended cost. In a rising market FIFO reports a lower cost of goods sold and higher profit; weighted average smooths that jump between months. Neither is wrong. The mistake is switching method to make a month look better.",
      "Choose the method to match how stock actually moves. FIFO suits goods with a short shelf life or serialised items, because you want the physical flow and the book flow to agree. Weighted average suits bulk materials — tobacco leaf, fabric, packing film — where purchases of the same grade blend together and tracing individual lots is more work than it is worth. Write the choice in your accounting policy note, apply it to a whole class of stock, and keep it stable across the year.",
      "The practical work is in the register, not the calculation. Every receipt needs a date, quantity, unit price and supplier; every issue needs a date and a reason. When one issue is missing, the valuation becomes an estimate. Run a test count each month on high-value lines and reconcile the register to the physical stock before you close. A difference of two or three units is normal wastage; a difference of a pallet is a process problem worth fixing.",
      "If you are setting this up for the first time, build the register in Excel with one row per transaction and a running balance column, then add a small summary sheet that totals receipts, issues and closing quantity by item. Keep the purchase price on the receipt row so the valuation formula never guesses. Once the layout is stable, move it to your accounting software or leave it in Excel — but keep the same fields either way."
    ]
  },
  {
    "id": "learning-in-public",
    "t": "Why Learning in Public Speeds Up Your Growth",
    "ex": "Share small lessons and build a visible record of your progress.",
    "cat": "Career",
    "date": "2026-09-10",
    "rt": 4,
    "ic": "bi-lightbulb",
    "g": "linear-gradient(135deg,#34495e,#1a252f)",
    "tags": "learning growth portfolio",
    "b": [
      "Sharing what you learn, even small lessons, forces you to understand it properly and creates a visible record of your progress.",
      "Post short notes, finished mini projects or lessons from mistakes. Over time this becomes a portfolio and attracts people with similar interests."
    ]
  },
  {
    "id": "reading-candlesticks",
    "t": "Reading Candlestick Charts: Basics for Beginners",
    "ex": "Open, high, low and close explained in plain language.",
    "cat": "Trading",
    "date": "2026-08-30",
    "rt": 6,
    "ic": "bi-graph-up-arrow",
    "g": "linear-gradient(135deg,#16a085,#0b4f44)",
    "tags": "trading chart candlestick",
    "b": [
      "Each candlestick shows the open, high, low and close for a period. The body shows the range between open and close, and the wicks show the extremes.",
      "Candles describe past price behaviour, not a promise about the future. Beginners should practise on a demo account and learn the basics before using real money."
    ]
  },
  {
    "id": "budget-vs-actual",
    "t": "Budget vs Actual: How to Spot Variances Early",
    "ex": "Compare plan and result every month and act while there is still time.",
    "cat": "Accounting",
    "date": "2026-08-14",
    "rt": 5,
    "ic": "bi-bar-chart-line",
    "g": "linear-gradient(135deg,#2980b9,#154360)",
    "tags": "budget variance mis report",
    "b": [
      "A budget vs actual report puts planned figures next to real results and highlights the variance. Review it monthly so problems show up while there is still time to act.",
      "Focus on the largest variances first, ask why they happened, and update the forecast if the cause is permanent."
    ]
  },
  {
    "id": "risk-management-basics",
    "t": "Risk Management Basics for New Traders",
    "ex": "Decide how much you can lose before you place a trade.",
    "cat": "Trading",
    "date": "2026-07-29",
    "rt": 5,
    "ic": "bi-shield-check",
    "g": "linear-gradient(135deg,#c0392b,#641e16)",
    "tags": "trading risk stop loss",
    "b": [
      "Risk management means deciding in advance how much you can afford to lose on a single trade and overall. Many educators suggest keeping the risk per trade small relative to the account.",
      "Use a written plan with entry, exit and stop levels, and never risk money you cannot afford to lose. This is education, not financial advice."
    ]
  }
];

/* Instant quote estimator on the Services page. Sample rates — edit freely. */
const QUOTE = {
  "services": [
    {
      "id": "bookkeeping-reports",
      "t": "Bookkeeping & reports",
      "base": 80,
      "step": 55,
      "label": "Months of books",
      "min": 1,
      "max": 12,
      "days": 5
    },
    {
      "id": "cloud-accounting-setup",
      "t": "QuickBooks / Xero setup",
      "base": 150,
      "step": 35,
      "label": "Bank feeds & accounts",
      "min": 1,
      "max": 6,
      "days": 5
    },
    {
      "id": "wordpress-website",
      "t": "WordPress website",
      "base": 250,
      "step": 65,
      "label": "Pages",
      "min": 1,
      "max": 12,
      "days": 10
    },
    {
      "id": "excel-template-customization",
      "t": "Excel template build",
      "base": 45,
      "step": 30,
      "label": "Sheets / reports",
      "min": 1,
      "max": 8,
      "days": 3
    },
    {
      "id": "warehouse-production-costing",
      "t": "Warehouse & production costing",
      "base": 200,
      "step": 60,
      "label": "Cost centres",
      "min": 1,
      "max": 6,
      "days": 8
    },
    {
      "id": "ongoing-support",
      "t": "Ongoing support plan",
      "base": 30,
      "step": 25,
      "label": "Months",
      "min": 1,
      "max": 12,
      "days": 1
    }
  ],
  "speeds": [
    {
      "id": "standard",
      "t": "Standard",
      "m": 1,
      "note": "Normal queue"
    },
    {
      "id": "priority",
      "t": "Priority",
      "m": 1.25,
      "note": "Move up the queue"
    },
    {
      "id": "rush",
      "t": "Rush",
      "m": 1.5,
      "note": "Fastest available slot"
    }
  ]
};

/* Site search index used by the command palette and the Search page. */
const SITE_INDEX = [
  {
    "t": "Home",
    "d": "Dashboard, services and featured work",
    "u": "index.html",
    "ty": "Page",
    "k": "portfolio dashboard featured slider"
  },
  {
    "t": "About",
    "d": "Skills, experience and education",
    "u": "about.html",
    "ty": "Page",
    "k": "profile accountant developer"
  },
  {
    "t": "Services",
    "d": "Hire me for accounting and web work",
    "u": "services.html",
    "ty": "Page",
    "k": "hire freelance quote estimator"
  },
  {
    "t": "Shop",
    "d": "Digital products and templates",
    "u": "shop.html",
    "ty": "Page",
    "k": "buy products store digital cart"
  },
  {
    "t": "Blog",
    "d": "Articles on accounting, Excel and web",
    "u": "blog.html",
    "ty": "Page",
    "k": "articles posts journal"
  },
  {
    "t": "Gallery",
    "d": "Live template demos and work samples",
    "u": "gallery.html",
    "ty": "Page",
    "k": "photos images demos preview"
  },
  {
    "t": "Contact",
    "d": "Send a message or ask for a quote",
    "u": "contact.html",
    "ty": "Page",
    "k": "email message hire phone whatsapp"
  },
  {
    "t": "Bookkeeping & Reports",
    "d": "Monthly books and management reports",
    "u": "services.html",
    "ty": "Service",
    "k": "ledger mis accounting"
  },
  {
    "t": "QuickBooks / Xero Setup",
    "d": "Cloud accounting setup",
    "u": "services.html",
    "ty": "Service",
    "k": "quickbooks xero cloud"
  },
  {
    "t": "WordPress Website",
    "d": "Responsive, SEO-friendly website",
    "u": "services.html",
    "ty": "Service",
    "k": "web design wordpress seo"
  },
  {
    "t": "Excel Template Customization",
    "d": "Templates adjusted to your business",
    "u": "services.html",
    "ty": "Service",
    "k": "excel spreadsheet formulas"
  },
  {
    "t": "Warehouse & Production Costing",
    "d": "Cost per unit and stock valuation",
    "u": "services.html",
    "ty": "Service",
    "k": "costing manufacturing inventory"
  },
  {
    "t": "Ongoing Support",
    "d": "Answers and small fixes after handover",
    "u": "services.html",
    "ty": "Service",
    "k": "support maintenance retainer"
  },
  {
    "t": "Skills",
    "d": "Accounting, HTML/CSS, WordPress, PHP, SEO",
    "u": "about.html",
    "ty": "Section",
    "k": "skill"
  },
  {
    "t": "Experience",
    "d": "Work history",
    "u": "about.html",
    "ty": "Section",
    "k": "job work"
  },
  {
    "t": "Education",
    "d": "MBA and MBS",
    "u": "about.html",
    "ty": "Section",
    "k": "mba mbs degree"
  },
  {
    "t": "Resume / CV",
    "d": "Download the latest resume",
    "u": "about.html",
    "ty": "Section",
    "k": "cv download resume"
  },
  {
    "t": "FAQ",
    "d": "Common questions about projects and payment",
    "u": "services.html",
    "ty": "Section",
    "k": "questions payment revisions"
  },
  {
    "t": "Cost Accounting System",
    "d": "Production costing and stock valuation",
    "u": "index.html",
    "ty": "Work",
    "k": "featured"
  },
  {
    "t": "Financial Reports",
    "d": "MIS, budget variance, reporting",
    "u": "index.html",
    "ty": "Work",
    "k": "featured"
  },
  {
    "t": "Trading Analysis",
    "d": "Market study and strategy notes",
    "u": "index.html",
    "ty": "Work",
    "k": "featured markets"
  },
  {
    "t": "Cost Sheet Template",
    "d": "Production cost sheet: material, labour and overhead.",
    "u": "checkout.html?p=cost-sheet",
    "ty": "Product",
    "k": "Excel Excel buy download template $9"
  },
  {
    "t": "Monthly MIS Report Template",
    "d": "Budget vs actual, variance and summary dashboard.",
    "u": "checkout.html?p=mis-report",
    "ty": "Product",
    "k": "Excel Excel / Google Sheets buy download template $12"
  },
  {
    "t": "Stock & Inventory Register",
    "d": "Stock in/out, balance and valuation sheet.",
    "u": "checkout.html?p=stock-register",
    "ty": "Product",
    "k": "Excel Excel buy download template $8"
  },
  {
    "t": "QuickBooks & Xero Starter Guide",
    "d": "Step-by-step guide for freelance bookkeepers.",
    "u": "checkout.html?p=qb-xero-guide",
    "ty": "Product",
    "k": "Guide PDF buy download template $15"
  },
  {
    "t": "Portfolio Website Template",
    "d": "HTML, CSS, Bootstrap and WordPress-ready files.",
    "u": "checkout.html?p=portfolio-template",
    "ty": "Product",
    "k": "Website HTML / CSS / JS buy download template $19"
  },
  {
    "t": "Free Budget vs Actual Sheet",
    "d": "Try a template before you buy.",
    "u": "checkout.html?p=free-budget",
    "ty": "Product",
    "k": "Free Excel buy download template $0"
  },
  {
    "t": "Aurora Minimal",
    "d": "Clean light portfolio with indigo gradient hero.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "Portfolio Websites demo sample buy template"
  },
  {
    "t": "Neon Dark",
    "d": "Dark futuristic portfolio with glowing accents.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "Portfolio Websites demo sample buy template"
  },
  {
    "t": "Sunset Creative",
    "d": "Warm gradient portfolio with rounded creative style.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "Portfolio Websites demo sample buy template"
  },
  {
    "t": "Corporate Pro",
    "d": "Trusted blue business-style personal portfolio.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "Portfolio Websites demo sample buy template"
  },
  {
    "t": "Editorial Serif",
    "d": "Elegant serif portfolio with magazine feel.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "Portfolio Websites demo sample buy template"
  },
  {
    "t": "Magazine Blog Theme",
    "d": "News and blog theme with post grid and categories.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "WordPress Themes demo sample buy template"
  },
  {
    "t": "Business Corporate Theme",
    "d": "Corporate theme with services, stats and pricing.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "WordPress Themes demo sample buy template"
  },
  {
    "t": "Shop Starter Theme",
    "d": "WooCommerce-ready store theme with product tiles.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "WordPress Themes demo sample buy template"
  },
  {
    "t": "Creative Agency Theme",
    "d": "Bold dark agency theme with case study grid.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "WordPress Themes demo sample buy template"
  },
  {
    "t": "SaaS Landing",
    "d": "Modern SaaS landing page layout with pricing.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "UI Layouts demo sample buy template"
  },
  {
    "t": "Mobile App Landing",
    "d": "Playful app landing layout with rounded cards.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "UI Layouts demo sample buy template"
  },
  {
    "t": "Fintech Layout",
    "d": "Dark green finance app layout with stat cards.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "UI Layouts demo sample buy template"
  },
  {
    "t": "E-commerce Layout",
    "d": "Clean product listing and promo layout.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "UI Layouts demo sample buy template"
  },
  {
    "t": "Finance Dashboard",
    "d": "Revenue, expense and profit overview.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "Report Dashboards demo sample buy template"
  },
  {
    "t": "Sales Analytics",
    "d": "Orders, conversion and top regions.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "Report Dashboards demo sample buy template"
  },
  {
    "t": "Cost & Production",
    "d": "Material, labour and overhead tracking.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "Report Dashboards demo sample buy template"
  },
  {
    "t": "Inventory Dashboard",
    "d": "Stock levels, movement and reorder alerts.",
    "u": "gallery.html",
    "ty": "Work",
    "k": "Report Dashboards demo sample buy template"
  },
  {
    "t": "Freelance Accounting Pricing: Hourly, Fixed Fee or Retainer",
    "d": "Freelance · 2026-11-12",
    "u": "post.html?id=freelance-accounting-pricing",
    "ty": "Blog",
    "k": "Compare hourly, fixed-fee and retainer pricing for freelance accounting work, and learn how to quote each one properly. freelance pricing upwork accounting"
  },
  {
    "t": "Cost Sheet Basics: A Simple Guide to Production Costing",
    "d": "Accounting · 2026-11-05",
    "u": "post.html?id=cost-sheet-basics",
    "ty": "Blog",
    "k": "Learn how to list material, labour and overhead in one clear cost sheet. cost sheet costing excel"
  },
  {
    "t": "From HTML to WordPress: Turning a Static Design into a Theme",
    "d": "Web Development · 2026-10-28",
    "u": "post.html?id=html-to-wordpress-theme",
    "ty": "Blog",
    "k": "Split your design into header, footer and templates, then make it dynamic. wordpress theme php html"
  },
  {
    "t": "Build a One-Screen Excel Dashboard Managers Actually Read",
    "d": "Excel · 2026-10-24",
    "u": "post.html?id=excel-dashboard-for-managers",
    "ty": "Blog",
    "k": "Design an Excel dashboard that fits one screen: four headline numbers, a trend line and no scrolling at all. excel dashboard kpi mis report"
  },
  {
    "t": "QuickBooks vs Xero: Which Is Better for Freelancers?",
    "d": "Accounting · 2026-10-19",
    "u": "post.html?id=quickbooks-vs-xero",
    "ty": "Blog",
    "k": "A practical way to choose cloud accounting software for your clients. quickbooks xero cloud bookkeeping"
  },
  {
    "t": "Building an International Career Profile, Step by Step",
    "d": "Career · 2026-10-05",
    "u": "post.html?id=working-abroad",
    "ty": "Blog",
    "k": "A focused CV, a matching LinkedIn page and a clear list of target countries. job abroad cv linkedin"
  },
  {
    "t": "On-Page SEO Checklist for Every New Page",
    "d": "Web Development · 2026-09-22",
    "u": "post.html?id=on-page-seo-checklist",
    "ty": "Blog",
    "k": "Titles, headings, links and speed: the basics to check before publishing. seo google ranking"
  },
  {
    "t": "Inventory Valuation: FIFO, Weighted Average and When to Use Each",
    "d": "Accounting · 2026-09-18",
    "u": "post.html?id=inventory-valuation-methods",
    "ty": "Blog",
    "k": "Pick FIFO or weighted average deliberately: the method decides closing stock value, reported cost and gross margin for the year. inventory valuation fifo weighted average"
  },
  {
    "t": "Why Learning in Public Speeds Up Your Growth",
    "d": "Career · 2026-09-10",
    "u": "post.html?id=learning-in-public",
    "ty": "Blog",
    "k": "Share small lessons and build a visible record of your progress. learning growth portfolio"
  },
  {
    "t": "Reading Candlestick Charts: Basics for Beginners",
    "d": "Trading · 2026-08-30",
    "u": "post.html?id=reading-candlesticks",
    "ty": "Blog",
    "k": "Open, high, low and close explained in plain language. trading chart candlestick"
  },
  {
    "t": "Budget vs Actual: How to Spot Variances Early",
    "d": "Accounting · 2026-08-14",
    "u": "post.html?id=budget-vs-actual",
    "ty": "Blog",
    "k": "Compare plan and result every month and act while there is still time. budget variance mis report"
  },
  {
    "t": "Risk Management Basics for New Traders",
    "d": "Trading · 2026-07-29",
    "u": "post.html?id=risk-management-basics",
    "ty": "Blog",
    "k": "Decide how much you can lose before you place a trade. trading risk stop loss"
  }
];

/* ---- derived data (no need to edit below) ---- */
Object.keys(DEMOS).forEach(k => DEMOS[k].items.forEach(x => {
  DEMO_PRODUCTS.push({ id: x.id, t: x.t, d: x.d, f: 'HTML / WordPress-ready', c: 'Website', p: x.p, img: DEMO_IMG[k] });
}));


/* =========================================================================
   DOCUMENTS (Documents page). id = Google Drive file ID.
   Drive: upload PDF > Share > "Anyone with the link" (Viewer) > copy link
   https://drive.google.com/file/d/FILE_ID/view  -> use FILE_ID below.
   lock:true = sensitive file. Shows "Request access" instead of Download.
   Remove lock:true from an item to allow direct download.
   ========================================================================= */
const DOCS = [
  { id: '1SDOU3MTMMukcO8He_JyIb-ES6HSBkvdL',   t: 'SSC Certificate',       cat: 'Academic Papers', d: 'Secondary School Certificate', lock: true },
  { id: '1LndZj9cWZl0kfxujax1D4FXDMgH3XFCu',   t: 'SSC Marksheet',         cat: 'Academic Papers', d: 'Secondary School Certificate', lock: true },
  { id: '1jz1XG63r6i5Kvf5llokGnuhAWzF--qlf',   t: 'HSC Certificate',       cat: 'Academic Papers', d: 'Higher Secondary Certificate', lock: true },
  { id: '1SUNqhQpZziNFBHP3JgLcJ3hquwM7bjbM',   t: 'HSC Marksheet',         cat: 'Academic Papers', d: 'Higher Secondary Certificate', lock: true },
  { id: '1s0lJw-kKsbwqqgGLJfdi_tg_DPhcruMO',   t: 'Bachelor Certificate',  cat: 'Academic Papers', d: 'Bachelor degree papers', lock: true },
  { id: '1Uv-Tuu9AHvJZwB2GNZFZ4gPzZQzmSUTq',   t: 'Bachelor Transcript',   cat: 'Academic Papers', d: 'Bachelor degree papers', lock: true },
  { id: '1fHciR3qe6keaqHD1AMvgElIeQKIpJhlB',   t: 'MBA Certificate',       cat: 'Academic Papers', d: 'Accounting & Information Systems', lock: true },
  { id: '16BvYdewgUt9HHE-AOytU13BLBraKUlif',   t: 'MBA Transcript',        cat: 'Academic Papers', d: 'Accounting & Information Systems', lock: true },
  { id: '10oNgGXP6AZYl8rIgpmJ6k5Dchtjcke60',   t: 'MBA Transcript Notary', cat: 'Academic Papers', d: 'Accounting & Information Systems', lock: true },
  { id: '1qvD1uFvEgDMrbO-x0EtrWtxpGJDeCB2U',   t: 'MBS Certificate',       cat: 'Academic Papers', d: 'Masters - Management', lock: true },
  { id: '1a-Ep9WXKkq6dqtYB3u0mEWVdSG0dgbJw',   t: 'MBS Transcript',        cat: 'Academic Papers', d: 'Masters - Management', lock: true },

  { id: '1wX6gfxxNcwIkezPwZhk5jCfNvYwtoWoS',   t: 'Training Certificates',    cat: 'Training & Internship',    d: 'Courses and training', lock: true },
  { id: '144SvlybyIEuqGwa5b7qO7p1Ky52Ifyva',   t: 'Internship Certificates',  cat: 'Training & Internship',    d: 'Courses and training', lock: true },
  { id: 'YOUR_FILE_ID_EXP',   t: 'Experience Certificates',  cat: 'Training & Internship',    d: 'Work experience letters' },
  { id: 'YOUR_FILE_ID_REC',   t: 'Recommendation Letter',    cat: 'Training & Internship',    d: 'Reference letter' },
  
  { id: '1IFcdgjSiWGU8pvv1naaQ_YVdUlqNdf1H',  t: 'Passport Copy',       cat: 'Passport & NID',    d: 'Passport information page (PDF)', lock: true },
  { id: '1ClBU526Gjc4BIQognjKbL4DM1w9XTtFM',  t: 'National ID',         cat: 'Passport & NID',    d: 'National ID Card (PDF)', lock: true },
  { id: '1pNrWn8twphD2dX23cldY6cC2tluGRJ4Q',  t: 'Signature',           cat: 'Passport & NID',    d: 'Signature (PDF)', lock: true },
  { id: '1xpLzkHGT7Ifjtuih-hVQfiJmbg6E4KVd',  t: 'Passport-size Photo', cat: 'Passport & NID',    d: 'Recent photo (PDF)' },

  { id: '1IHqC10fyD8qnNIFmIHae7IPhhJWrwYCR',   t: 'CV/Resume',  cat: 'CV',    d: 'CV-PDF' },
  { id: '1Yt5nW6dpv8lO7Ru4IOsYE5sK3uA_LE5W',   t: 'CV/Resume',  cat: 'CV',    d: 'CV-Europass-PDF' },
  { id: '1RtZX2Whp_7fgyaHJhF5WJ2FTTP9OyVpw',   t: 'CV/Resume',  cat: 'CV',    d: 'CV-Canada-PDF' },
  { id: '1oyp5hHLaj0B6MiWm81VtKYYHaGn0d80Z',   t: 'CV/Resume',  cat: 'CV',    d: 'CV-MS File' },

  { id: '11RtDv16TcJWHH2fQv0qKDKTJS_Q3Gu4l',   t: 'Expense Report - June-26',      cat: 'Report-Jute Mill',    d: 'Monthly Expense Report' },
  { id: '1WjU6Wg8bZ7a9g1lgjEBdc9O3aHupSsnL',   t: 'Expense Report - July-26',      cat: 'Report-Jute Mill',    d: 'Monthly Expense Report' },
  { id: '1-WoEwnT0amtivn-yN4Mginwh6ODy6yHy',   t: 'Expense Report - August-26',    cat: 'Report-Jute Mill',    d: 'Monthly Expense Report' },
  { id: '10z9Zpb_DZET6kVO2J0y7PIhk0HJy2Uyx',   t: 'Expense Report - September-26', cat: 'Report-Jute Mill',    d: 'Monthly Expense Report' },
  { id: '1Agzbkuhnm4BX2lR-5dD23YJIze9rb8NP',   t: 'Expense Report - October-26',   cat: 'Report-Jute Mill',    d: 'Monthly Expense Report' },
  { id: '11Q1xBquTDS6RnHIJy5GoTPNAqm42i4rE',   t: 'Expense Report - November-26',  cat: 'Report-Jute Mill',    d: 'Monthly Expense Report' },
  { id: '1zY7oWdN_OmRONaXW7PmMzlTZwfrsb1YY',   t: 'Expense Report - December-26',  cat: 'Report-Jute Mill',    d: 'Monthly Expense Report' },
  { id: '1zY7oWdN_OmRONaXW7PmMzlTZwfrsb1YY',   t: 'Exp. Report - June To December-26',  cat: 'Report-Jute Mill',    d: 'Monthly Expense Report' },
];
(function () {
  for (var i = SITE_INDEX.length - 1; i >= 0; i--) if (/shop\.html/.test(SITE_INDEX[i].u || '')) SITE_INDEX.splice(i, 1);
  SITE_INDEX.push({ t: 'Documents', d: 'Academic papers, other papers, photo, passport and signature (PDF)', u: 'documents.html', ty: 'Page', k: 'download pdf certificate transcript photo passport signature papers' });
  DOCS.forEach(function (x) { SITE_INDEX.push({ t: x.t, d: x.cat + ' \u00b7 ' + x.d, u: 'documents.html', ty: 'Section', k: 'document download pdf ' + x.cat }); });
})();
