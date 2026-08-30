// WebShelf - 模块化数据与逻辑
// 支持多分类标签，一个网站可属于多个模块

// ==================== 模块定义 ====================
const MODULES = {
    frontend: {
        id: 'frontend',
        title: '🎨 前端开发',
        desc: 'HTML、CSS、JavaScript、框架与工具',
        color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        tags: ['frontend', 'javascript', 'css', 'framework']
    },
    backend: {
        id: 'backend',
        title: '⚙️ 后端开发',
        desc: '服务器、数据库、API、服务端语言',
        color: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
        tags: ['backend', 'database', 'api', 'server']
    },
    mobile: {
        id: 'mobile',
        title: '📱 移动端 & 小程序',
        desc: 'iOS、Android、小程序、跨平台开发',
        color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        tags: ['mobile', 'miniapp', 'ios', 'android']
    },
    design: {
        id: 'design',
        title: '✏️ UI/UX 设计',
        desc: '设计工具、灵感、图标、配色资源',
        color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        tags: ['design', 'ui', 'ux', 'icon']
    },
    devtools: {
        id: 'devtools',
        title: '🛠️ 开发工具',
        desc: '编辑器、IDE、调试工具、效率工具',
        color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        tags: ['devtools', 'editor', 'git', 'tool']
    },
    learning: {
        id: 'learning',
        title: '📚 学习资源',
        desc: '教程、文档、在线课程、技术博客',
        color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        tags: ['learning', 'tutorial', 'course', 'blog']
    },
    community: {
        id: 'community',
        title: '👥 开源社区',
        desc: '代码托管、技术社区、问答平台',
        color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        tags: ['community', 'github', 'forum', 'qa']
    },
    cloud: {
        id: 'cloud',
        title: '☁️ 云服务 & 部署',
        desc: '云服务器、CDN、域名、监控',
        color: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        tags: ['cloud', 'hosting', 'cdn', 'deploy']
    },
    api: {
        id: 'api',
        title: '🔌 API & 数据',
        desc: '第三方API、数据服务、测试工具',
        color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        tags: ['api', 'data', 'json', 'test']
    },
    ai: {
        id: 'ai',
        title: '🤖 AI & 机器学习',
        desc: 'AI工具、模型、API、学习资源',
        color: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        tags: ['ai', 'ml', 'gpt', 'model']
    },
    proworkflows: {
        id: 'proworkflows',
        title: '👨‍💻 大佬工作流',
        desc: '知名开发者的工具链、工作流与效率配置推荐',
        color: 'linear-gradient(135deg, #f5af19 0%, #f12711 100%)',
        tags: ['proworkflows', 'workflow', 'productivity', 'setup']
    }
};

// ==================== 网站数据库 ====================
const SITES_DATABASE = [
    // ========== 前端开发 ==========
    {
        id: 'mdn',
        name: 'MDN Web Docs',
        url: 'https://developer.mozilla.org/',
        desc: '最权威的Web开发文档，HTML、CSS、JavaScript标准参考',
        tags: ['frontend', 'learning', 'javascript', 'css'],
        icon: '📖'
    },
    {
        id: 'caniuse',
        name: 'Can I Use',
        url: 'https://caniuse.com/',
        desc: '查询Web技术浏览器兼容性支持情况',
        tags: ['frontend', 'tool', 'css', 'javascript'],
        icon: '🔍'
    },
    {
        id: 'jquery',
        name: 'jQuery',
        url: 'https://jquery.com/',
        desc: '经典的JavaScript库，简化DOM操作',
        tags: ['frontend', 'javascript', 'framework'],
        icon: '$'
    },
    {
        id: 'react',
        name: 'React',
        url: 'https://react.dev/',
        desc: 'Meta开发的组件化UI库，现代前端必备',
        tags: ['frontend', 'javascript', 'framework'],
        icon: '⚛️'
    },
    {
        id: 'vue',
        name: 'Vue.js',
        url: 'https://vuejs.org/',
        desc: '渐进式JavaScript框架，易学易用',
        tags: ['frontend', 'javascript', 'framework'],
        icon: '💚'
    },
    {
        id: 'angular',
        name: 'Angular',
        url: 'https://angular.io/',
        desc: 'Google的企业级前端框架',
        tags: ['frontend', 'javascript', 'framework'],
        icon: '🅰️'
    },
    {
        id: 'svelte',
        name: 'Svelte',
        url: 'https://svelte.dev/',
        desc: '编译时框架，无虚拟DOM，性能优异',
        tags: ['frontend', 'javascript', 'framework'],
        icon: '🧡'
    },
    {
        id: 'nextjs',
        name: 'Next.js',
        url: 'https://nextjs.org/',
        desc: 'React全栈框架，SSR、SSG、API Routes',
        tags: ['frontend', 'backend', 'javascript', 'framework'],
        icon: '▲'
    },
    {
        id: 'nuxt',
        name: 'Nuxt',
        url: 'https://nuxt.com/',
        desc: 'Vue全栈框架，服务端渲染',
        tags: ['frontend', 'backend', 'javascript', 'framework'],
        icon: '💚'
    },
    {
        id: 'tailwind',
        name: 'Tailwind CSS',
        url: 'https://tailwindcss.com/',
        desc: '实用优先的CSS框架，原子化样式',
        tags: ['frontend', 'css', 'framework'],
        icon: '🌊'
    },
    {
        id: 'bootstrap',
        name: 'Bootstrap',
        url: 'https://getbootstrap.com/',
        desc: '最流行的响应式CSS框架',
        tags: ['frontend', 'css', 'framework'],
        icon: '🅱️'
    },
    {
        id: 'sass',
        name: 'Sass',
        url: 'https://sass-lang.com/',
        desc: 'CSS预处理器，变量、嵌套、混入',
        tags: ['frontend', 'css', 'tool'],
        icon: '💎'
    },
    {
        id: 'webpack',
        name: 'Webpack',
        url: 'https://webpack.js.org/',
        desc: '强大的模块打包工具',
        tags: ['frontend', 'devtools', 'build'],
        icon: '📦'
    },
    {
        id: 'vite',
        name: 'Vite',
        url: 'https://vitejs.dev/',
        desc: '下一代前端构建工具，极速冷启动',
        tags: ['frontend', 'devtools', 'build'],
        icon: '⚡'
    },
    {
        id: 'parcel',
        name: 'Parcel',
        url: 'https://parceljs.org/',
        desc: '零配置构建工具',
        tags: ['frontend', 'devtools', 'build'],
        icon: '📦'
    },
    {
        id: 'eslint',
        name: 'ESLint',
        url: 'https://eslint.org/',
        desc: 'JavaScript代码检查工具',
        tags: ['frontend', 'devtools', 'javascript'],
        icon: '🔍'
    },
    {
        id: 'prettier',
        name: 'Prettier',
        url: 'https://prettier.io/',
        desc: '代码格式化工具',
        tags: ['frontend', 'devtools', 'tool'],
        icon: '✨'
    },
    {
        id: 'typescript',
        name: 'TypeScript',
        url: 'https://www.typescriptlang.org/',
        desc: 'JavaScript的超集，添加类型系统',
        tags: ['frontend', 'backend', 'javascript', 'tool'],
        icon: '🔷'
    },
    {
        id: 'npm',
        name: 'npm',
        url: 'https://www.npmjs.com/',
        desc: 'Node.js包管理器，最大的JavaScript包仓库',
        tags: ['frontend', 'backend', 'devtools', 'javascript'],
        icon: '📦'
    },
    {
        id: 'yarn',
        name: 'Yarn',
        url: 'https://yarnpkg.com/',
        desc: 'Facebook开发的快速包管理器',
        tags: ['frontend', 'backend', 'devtools', 'javascript'],
        icon: '🧶'
    },
    {
        id: 'pnpm',
        name: 'pnpm',
        url: 'https://pnpm.io/',
        desc: '高效的包管理器，节省磁盘空间',
        tags: ['frontend', 'backend', 'devtools', 'javascript'],
        icon: '📦'
    },
    {
        id: 'babel',
        name: 'Babel',
        url: 'https://babeljs.io/',
        desc: 'JavaScript编译器，转换新特性为兼容代码',
        tags: ['frontend', 'devtools', 'javascript'],
        icon: '🔄'
    },
    {
        id: 'storybook',
        name: 'Storybook',
        url: 'https://storybook.js.org/',
        desc: 'UI组件开发和测试环境',
        tags: ['frontend', 'devtools', 'design'],
        icon: '📚'
    },
    {
        id: 'jsdelivr',
        name: 'jsDelivr',
        url: 'https://www.jsdelivr.com/',
        desc: '免费CDN，加速npm包和GitHub文件',
        tags: ['frontend', 'cloud', 'cdn'],
        icon: '🚀'
    },
    {
        id: 'unpkg',
        name: 'unpkg',
        url: 'https://unpkg.com/',
        desc: 'npm包的快速CDN',
        tags: ['frontend', 'cloud', 'cdn'],
        icon: '📦'
    },
    {
        id: 'codepen',
        name: 'CodePen',
        url: 'https://codepen.io/',
        desc: '在线代码编辑和展示平台',
        tags: ['frontend', 'learning', 'tool'],
        icon: '✒️'
    },
    {
        id: 'jsfiddle',
        name: 'JSFiddle',
        url: 'https://jsfiddle.net/',
        desc: '在线JavaScript代码测试',
        tags: ['frontend', 'learning', 'tool'],
        icon: '🎻'
    },
    {
        id: 'stackblitz',
        name: 'StackBlitz',
        url: 'https://stackblitz.com/',
        desc: '云端IDE，基于VS Code的在线编辑器',
        tags: ['frontend', 'devtools', 'editor'],
        icon: '⚡'
    },
    {
        id: 'codesandbox',
        name: 'CodeSandbox',
        url: 'https://codesandbox.io/',
        desc: '云端Web开发环境',
        tags: ['frontend', 'devtools', 'editor'],
        icon: '🏖️'
    },

    // ========== 后端开发 ==========
    {
        id: 'nodejs',
        name: 'Node.js',
        url: 'https://nodejs.org/',
        desc: '基于Chrome V8的JavaScript运行时',
        tags: ['backend', 'javascript', 'server'],
        icon: '🟢'
    },
    {
        id: 'deno',
        name: 'Deno',
        url: 'https://deno.land/',
        desc: '现代化的JavaScript/TypeScript运行时',
        tags: ['backend', 'javascript', 'server'],
        icon: '🦕'
    },
    {
        id: 'bun',
        name: 'Bun',
        url: 'https://bun.sh/',
        desc: '超快速的JavaScript运行时和工具集',
        tags: ['backend', 'javascript', 'server'],
        icon: '🥯'
    },
    {
        id: 'express',
        name: 'Express',
        url: 'https://expressjs.com/',
        desc: '极简的Node.js Web框架',
        tags: ['backend', 'javascript', 'framework'],
        icon: '🚂'
    },
    {
        id: 'koa',
        name: 'Koa',
        url: 'https://koajs.com/',
        desc: '由Express原班人马打造的下一代框架',
        tags: ['backend', 'javascript', 'framework'],
        icon: '🦘'
    },
    {
        id: 'nestjs',
        name: 'NestJS',
        url: 'https://nestjs.com/',
        desc: '企业级Node.js框架，支持TypeScript',
        tags: ['backend', 'javascript', 'framework'],
        icon: '🐱'
    },
    {
        id: 'fastify',
        name: 'Fastify',
        url: 'https://www.fastify.io/',
        desc: '高性能的Node.js Web框架',
        tags: ['backend', 'javascript', 'framework'],
        icon: '⚡'
    },
    {
        id: 'python',
        name: 'Python',
        url: 'https://www.python.org/',
        desc: '简洁优雅的后端开发语言',
        tags: ['backend', 'python', 'language'],
        icon: '🐍'
    },
    {
        id: 'django',
        name: 'Django',
        url: 'https://www.djangoproject.com/',
        desc: 'Python全功能Web框架',
        tags: ['backend', 'python', 'framework'],
        icon: '🎸'
    },
    {
        id: 'flask',
        name: 'Flask',
        url: 'https://flask.palletsprojects.com/',
        desc: '轻量级Python Web框架',
        tags: ['backend', 'python', 'framework'],
        icon: '🌶️'
    },
    {
        id: 'fastapi',
        name: 'FastAPI',
        url: 'https://fastapi.tiangolo.com/',
        desc: '现代、高性能的Python Web框架',
        tags: ['backend', 'python', 'framework', 'api'],
        icon: '⚡'
    },
    {
        id: 'go',
        name: 'Go',
        url: 'https://golang.org/',
        desc: 'Google开发的高性能编程语言',
        tags: ['backend', 'go', 'language'],
        icon: '🐹'
    },
    {
        id: 'gin',
        name: 'Gin',
        url: 'https://gin-gonic.com/',
        desc: 'Go语言高性能Web框架',
        tags: ['backend', 'go', 'framework'],
        icon: '🍸'
    },
    {
        id: 'java',
        name: 'Java',
        url: 'https://www.java.com/',
        desc: '企业级后端开发语言',
        tags: ['backend', 'java', 'language'],
        icon: '☕'
    },
    {
        id: 'spring',
        name: 'Spring',
        url: 'https://spring.io/',
        desc: 'Java最流行的开发框架',
        tags: ['backend', 'java', 'framework'],
        icon: '🍃'
    },
    {
        id: 'springboot',
        name: 'Spring Boot',
        url: 'https://spring.io/projects/spring-boot',
        desc: '简化Spring应用开发',
        tags: ['backend', 'java', 'framework'],
        icon: '🚀'
    },
    {
        id: 'php',
        name: 'PHP',
        url: 'https://www.php.net/',
        desc: '最流行的Web后端语言之一',
        tags: ['backend', 'php', 'language'],
        icon: '🐘'
    },
    {
        id: 'laravel',
        name: 'Laravel',
        url: 'https://laravel.com/',
        desc: '优雅的PHP Web框架',
        tags: ['backend', 'php', 'framework'],
        icon: '🟥'
    },
    {
        id: 'symfony',
        name: 'Symfony',
        url: 'https://symfony.com/',
        desc: '企业级PHP框架',
        tags: ['backend', 'php', 'framework'],
        icon: '🎵'
    },
    {
        id: 'ruby',
        name: 'Ruby',
        url: 'https://www.ruby-lang.org/',
        desc: '优雅的编程语言',
        tags: ['backend', 'ruby', 'language'],
        icon: '💎'
    },
    {
        id: 'rails',
        name: 'Ruby on Rails',
        url: 'https://rubyonrails.org/',
        desc: '全功能Ruby Web框架',
        tags: ['backend', 'ruby', 'framework'],
        icon: '🚃'
    },
    {
        id: 'rust',
        name: 'Rust',
        url: 'https://www.rust-lang.org/',
        desc: '安全高性能的系统编程语言',
        tags: ['backend', 'rust', 'language'],
        icon: '🦀'
    },
    {
        id: 'actix',
        name: 'Actix',
        url: 'https://actix.rs/',
        desc: 'Rust强大的Web框架',
        tags: ['backend', 'rust', 'framework'],
        icon: '🎭'
    },
    {
        id: 'postgresql',
        name: 'PostgreSQL',
        url: 'https://www.postgresql.org/',
        desc: '最强大的开源关系型数据库',
        tags: ['backend', 'database'],
        icon: '🐘'
    },
    {
        id: 'mysql',
        name: 'MySQL',
        url: 'https://www.mysql.com/',
        desc: '最流行的开源数据库',
        tags: ['backend', 'database'],
        icon: '🐬'
    },
    {
        id: 'mongodb',
        name: 'MongoDB',
        url: 'https://www.mongodb.com/',
        desc: '文档型NoSQL数据库',
        tags: ['backend', 'database'],
        icon: '🍃'
    },
    {
        id: 'redis',
        name: 'Redis',
        url: 'https://redis.io/',
        desc: '高性能内存数据库',
        tags: ['backend', 'database', 'cache'],
        icon: '🔴'
    },
    {
        id: 'elasticsearch',
        name: 'Elasticsearch',
        url: 'https://www.elastic.co/',
        desc: '分布式搜索和分析引擎',
        tags: ['backend', 'database', 'search'],
        icon: '🔍'
    },
    {
        id: 'prisma',
        name: 'Prisma',
        url: 'https://www.prisma.io/',
        desc: '下一代ORM，类型安全的数据库工具',
        tags: ['backend', 'database', 'javascript'],
        icon: '🔺'
    },
    {
        id: 'typeorm',
        name: 'TypeORM',
        url: 'https://typeorm.io/',
        desc: 'TypeScript和JavaScript的ORM',
        tags: ['backend', 'database', 'javascript'],
        icon: '📦'
    },
    {
        id: 'nginx',
        name: 'Nginx',
        url: 'https://nginx.org/',
        desc: '高性能Web服务器和反向代理',
        tags: ['backend', 'server'],
        icon: '🟢'
    },
    {
        id: 'apache',
        name: 'Apache',
        url: 'https://httpd.apache.org/',
        desc: '最流行的Web服务器',
        tags: ['backend', 'server'],
        icon: '🪶'
    },
    {
        id: 'docker',
        name: 'Docker',
        url: 'https://www.docker.com/',
        desc: '容器化应用部署平台',
        tags: ['backend', 'cloud', 'devops'],
        icon: '🐳'
    },
    {
        id: 'kubernetes',
        name: 'Kubernetes',
        url: 'https://kubernetes.io/',
        desc: '容器编排系统',
        tags: ['backend', 'cloud', 'devops'],
        icon: '☸️'
    },
    {
        id: 'kafka',
        name: 'Apache Kafka',
        url: 'https://kafka.apache.org/',
        desc: '分布式流处理平台',
        tags: ['backend', 'database', 'message'],
        icon: '📨'
    },
    {
        id: 'rabbitmq',
        name: 'RabbitMQ',
        url: 'https://www.rabbitmq.com/',
        desc: '消息队列系统',
        tags: ['backend', 'message'],
        icon: '🐰'
    },
    {
        id: 'graphql',
        name: 'GraphQL',
        url: 'https://graphql.org/',
        desc: 'API查询语言',
        tags: ['backend', 'frontend', 'api'],
        icon: '◈'
    },
    {
        id: 'swagger',
        name: 'Swagger',
        url: 'https://swagger.io/',
        desc: 'API设计和文档工具',
        tags: ['backend', 'api', 'tool'],
        icon: '🌿'
    },
    {
        id: 'postman',
        name: 'Postman',
        url: 'https://www.postman.com/',
        desc: 'API开发和测试工具',
        tags: ['backend', 'api', 'tool', 'devtools'],
        icon: '🚀'
    },

    // ========== 移动端 & 小程序 ==========
    {
        id: 'reactnative',
        name: 'React Native',
        url: 'https://reactnative.dev/',
        desc: '用React构建原生移动应用',
        tags: ['mobile', 'javascript', 'framework', 'ios', 'android'],
        icon: '⚛️'
    },
    {
        id: 'flutter',
        name: 'Flutter',
        url: 'https://flutter.dev/',
        desc: 'Google的跨平台UI工具包',
        tags: ['mobile', 'dart', 'framework', 'ios', 'android'],
        icon: '🦋'
    },
    {
        id: 'dart',
        name: 'Dart',
        url: 'https://dart.dev/',
        desc: 'Flutter使用的编程语言',
        tags: ['mobile', 'dart', 'language'],
        icon: '🎯'
    },
    {
        id: 'swift',
        name: 'Swift',
        url: 'https://swift.org/',
        desc: 'Apple开发的iOS/macOS语言',
        tags: ['mobile', 'swift', 'language', 'ios'],
        icon: '🐦'
    },
    {
        id: 'kotlin',
        name: 'Kotlin',
        url: 'https://kotlinlang.org/',
        desc: 'Android官方推荐语言',
        tags: ['mobile', 'kotlin', 'language', 'android'],
        icon: '🟣'
    },
    {
        id: 'ionic',
        name: 'Ionic',
        url: 'https://ionicframework.com/',
        desc: '混合移动应用开发框架',
        tags: ['mobile', 'javascript', 'framework', 'ios', 'android'],
        icon: '⚡'
    },
    {
        id: 'capacitor',
        name: 'Capacitor',
        url: 'https://capacitorjs.com/',
        desc: '跨平台原生应用容器',
        tags: ['mobile', 'javascript', 'framework', 'ios', 'android'],
        icon: '⚡'
    },
    {
        id: 'expo',
        name: 'Expo',
        url: 'https://expo.dev/',
        desc: 'React Native开发平台',
        tags: ['mobile', 'javascript', 'framework', 'ios', 'android'],
        icon: '📱'
    },
    {
        id: 'wechat-miniprogram',
        name: '微信小程序',
        url: 'https://developers.weixin.qq.com/miniprogram/dev/framework/',
        desc: '微信官方小程序开发文档',
        tags: ['mobile', 'miniapp', 'javascript'],
        icon: '💬'
    },
    {
        id: 'taro',
        name: 'Taro',
        url: 'https://taro.zone/',
        desc: '京东多端统一开发解决方案',
        tags: ['mobile', 'miniapp', 'javascript', 'react'],
        icon: '🎯'
    },
    {
        id: 'uniapp',
        name: 'uni-app',
        url: 'https://uniapp.dcloud.net.cn/',
        desc: 'DCloud跨平台开发框架',
        tags: ['mobile', 'miniapp', 'javascript', 'vue'],
        icon: '🌐'
    },
    {
        id: 'electron',
        name: 'Electron',
        url: 'https://www.electronjs.org/',
        desc: '用Web技术构建桌面应用',
        tags: ['mobile', 'desktop', 'javascript'],
        icon: '⚡'
    },
    {
        id: 'tauri',
        name: 'Tauri',
        url: 'https://tauri.app/',
        desc: 'Rust构建的轻量级桌面应用框架',
        tags: ['mobile', 'desktop', 'rust', 'javascript'],
        icon: '🦀'
    },

    // ========== UI/UX 设计 ==========
    {
        id: 'figma',
        name: 'Figma',
        url: 'https://www.figma.com/',
        desc: '在线协作设计工具',
        tags: ['design', 'ui', 'tool'],
        icon: '🎨'
    },
    {
        id: 'sketch',
        name: 'Sketch',
        url: 'https://www.sketch.com/',
        desc: 'Mac平台专业UI设计工具',
        tags: ['design', 'ui', 'tool'],
        icon: '💎'
    },
    {
        id: 'adobexd',
        name: 'Adobe XD',
        url: 'https://www.adobe.com/products/xd.html',
        desc: 'Adobe用户体验设计工具',
        tags: ['design', 'ui', 'ux', 'tool'],
        icon: '🟣'
    },
    {
        id: 'dribbble',
        name: 'Dribbble',
        url: 'https://dribbble.com/',
        desc: '设计师作品展示平台',
        tags: ['design', 'ui', 'inspiration'],
        icon: '🏀'
    },
    {
        id: 'behance',
        name: 'Behance',
        url: 'https://www.behance.net/',
        desc: 'Adobe创意作品平台',
        tags: ['design', 'ui', 'inspiration'],
        icon: '🎨'
    },
    {
        id: 'pinterest',
        name: 'Pinterest',
        url: 'https://www.pinterest.com/',
        desc: '图片灵感收集平台',
        tags: ['design', 'inspiration'],
        icon: '📌'
    },
    {
        id: 'coolors',
        name: 'Coolors',
        url: 'https://coolors.co/',
        desc: '配色方案生成器',
        tags: ['design', 'color', 'tool'],
        icon: '🎨'
    },
    {
        id: 'colorhunt',
        name: 'Color Hunt',
        url: 'https://colorhunt.co/',
        desc: '设计师配色灵感',
        tags: ['design', 'color'],
        icon: '💝'
    },
    {
        id: 'uigradients',
        name: 'UI Gradients',
        url: 'https://uigradients.com/',
        desc: '渐变配色灵感',
        tags: ['design', 'color', 'css'],
        icon: '🌈'
    },
    {
        id: 'fontawesome',
        name: 'Font Awesome',
        url: 'https://fontawesome.com/',
        desc: '最流行的图标字体库',
        tags: ['design', 'icon', 'font'],
        icon: '🎭'
    },
    {
        id: 'heroicons',
        name: 'Heroicons',
        url: 'https://heroicons.com/',
        desc: '精美的SVG图标集',
        tags: ['design', 'icon'],
        icon: '🦸'
    },
    {
        id: 'iconfont',
        name: '阿里巴巴Iconfont',
        url: 'https://www.iconfont.cn/',
        desc: '国内最大的图标库',
        tags: ['design', 'icon'],
        icon: '🔤'
    },
    {
        id: 'undraw',
        name: 'unDraw',
        url: 'https://undraw.co/',
        desc: '开源插画库',
        tags: ['design', 'illustration'],
        icon: '🎨'
    },
    {
        id: 'removebg',
        name: 'Remove.bg',
        url: 'https://www.remove.bg/',
        desc: 'AI自动抠图工具',
        tags: ['design', 'tool', 'ai'],
        icon: '✂️'
    },
    {
        id: 'canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        desc: '在线平面设计工具',
        tags: ['design', 'tool'],
        icon: '🎨'
    },
    {
        id: 'photopea',
        name: 'Photopea',
        url: 'https://www.photopea.com/',
        desc: '免费的在线Photoshop替代品',
        tags: ['design', 'tool'],
        icon: '🖼️'
    },
    {
        id: 'awwwards',
        name: 'Awwwards',
        url: 'https://www.awwwards.com/',
        desc: '网站设计大奖和灵感',
        tags: ['design', 'inspiration', 'web'],
        icon: '🏆'
    },
    {
        id: 'mobbin',
        name: 'Mobbin',
        url: 'https://mobbin.com/',
        desc: '移动应用设计灵感库',
        tags: ['design', 'inspiration', 'mobile'],
        icon: '📱'
    },
    {
        id: 'landingfolio',
        name: 'Landingfolio',
        url: 'https://www.landingfolio.com/',
        desc: '落地页设计灵感',
        tags: ['design', 'inspiration', 'web'],
        icon: '🚀'
    },
    {
        id: 'screenlane',
        name: 'Screenlane',
        url: 'https://screenlane.com/',
        desc: 'UI设计模式和灵感',
        tags: ['design', 'inspiration', 'ui'],
        icon: '📱'
    },

    // ========== 开发工具 ==========
    {
        id: 'vscode',
        name: 'VS Code',
        url: 'https://code.visualstudio.com/',
        desc: '最流行的代码编辑器',
        tags: ['devtools', 'editor', 'javascript'],
        icon: '💙'
    },
    {
        id: 'jetbrains',
        name: 'JetBrains',
        url: 'https://www.jetbrains.com/',
        desc: '专业IDE厂商，WebStorm、PyCharm等',
        tags: ['devtools', 'editor'],
        icon: '🎯'
    },
    {
        id: 'sublime',
        name: 'Sublime Text',
        url: 'https://www.sublimetext.com/',
        desc: '轻量级代码编辑器',
        tags: ['devtools', 'editor'],
        icon: '🔵'
    },
    {
        id: 'vim',
        name: 'Vim',
        url: 'https://www.vim.org/',
        desc: '强大的文本编辑器',
        tags: ['devtools', 'editor'],
        icon: '📝'
    },
    {
        id: 'neovim',
        name: 'Neovim',
        url: 'https://neovim.io/',
        desc: 'Vim的现代化重构版本',
        tags: ['devtools', 'editor'],
        icon: '🌙'
    },
    {
        id: 'github',
        name: 'GitHub',
        url: 'https://github.com/',
        desc: '最大的代码托管平台',
        tags: ['community', 'devtools', 'git'],
        icon: '🐱'
    },
    {
        id: 'gitlab',
        name: 'GitLab',
        url: 'https://gitlab.com/',
        desc: 'DevOps一体化平台',
        tags: ['community', 'devtools', 'git'],
        icon: '🦊'
    },
    {
        id: 'gitee',
        name: 'Gitee',
        url: 'https://gitee.com/',
        desc: '国内代码托管平台',
        tags: ['community', 'devtools', 'git'],
        icon: '🇨🇳'
    },
    {
        id: 'git',
        name: 'Git',
        url: 'https://git-scm.com/',
        desc: '分布式版本控制系统',
        tags: ['devtools', 'git'],
        icon: '🔀'
    },
    {
        id: 'sourcetree',
        name: 'Sourcetree',
        url: 'https://www.sourcetreeapp.com/',
        desc: '免费的Git图形客户端',
        tags: ['devtools', 'git'],
        icon: '🌳'
    },
    {
        id: 'githubdesktop',
        name: 'GitHub Desktop',
        url: 'https://desktop.github.com/',
        desc: 'GitHub官方桌面客户端',
        tags: ['devtools', 'git'],
        icon: '🐱'
    },
    {
        id: 'homebrew',
        name: 'Homebrew',
        url: 'https://brew.sh/',
        desc: 'macOS包管理器',
        tags: ['devtools', 'tool'],
        icon: '🍺'
    },
    {
        id: 'chocolatey',
        name: 'Chocolatey',
        url: 'https://chocolatey.org/',
        desc: 'Windows包管理器',
        tags: ['devtools', 'tool'],
        icon: '🍫'
    },
    {
        id: 'scoop',
        name: 'Scoop',
        url: 'https://scoop.sh/',
        desc: 'Windows命令行包管理器',
        tags: ['devtools', 'tool'],
        icon: '🥄'
    },
    {
        id: 'iterm2',
        name: 'iTerm2',
        url: 'https://iterm2.com/',
        desc: 'macOS终端替代品',
        tags: ['devtools', 'terminal'],
        icon: '💻'
    },
    {
        id: 'windows-terminal',
        name: 'Windows Terminal',
        url: 'https://aka.ms/terminal',
        desc: 'Windows现代化终端',
        tags: ['devtools', 'terminal'],
        icon: '🪟'
    },
    {
        id: 'warp',
        name: 'Warp',
        url: 'https://www.warp.dev/',
        desc: 'AI驱动的现代终端',
        tags: ['devtools', 'terminal', 'ai'],
        icon: '🌀'
    },
    {
        id: 'fig',
        name: 'Fig',
        url: 'https://fig.io/',
        desc: '终端自动补全工具',
        tags: ['devtools', 'terminal'],
        icon: '📊'
    },
    {
        id: 'insomnia',
        name: 'Insomnia',
        url: 'https://insomnia.rest/',
        desc: 'API调试客户端',
        tags: ['devtools', 'api', 'tool'],
        icon: '🦉'
    },
    {
        id: 'httpie',
        name: 'HTTPie',
        url: 'https://httpie.io/',
        desc: '人性化的命令行HTTP客户端',
        tags: ['devtools', 'api', 'tool'],
        icon: '🥧'
    },
    {
        id: 'regex101',
        name: 'regex101',
        url: 'https://regex101.com/',
        desc: '正则表达式测试和学习工具',
        tags: ['devtools', 'tool'],
        icon: '🔤'
    },
    {
        id: 'jsoneditor',
        name: 'JSON Editor Online',
        url: 'https://jsoneditoronline.org/',
        desc: '在线JSON编辑器',
        tags: ['devtools', 'tool', 'json'],
        icon: '📝'
    },
    {
        id: 'carbon',
        name: 'Carbon',
        url: 'https://carbon.now.sh/',
        desc: '代码截图美化工具',
        tags: ['devtools', 'tool'],
        icon: '⚫'
    },
    {
        id: 'readme',
        name: 'ReadMe',
        url: 'https://readme.com/',
        desc: 'API文档生成平台',
        tags: ['devtools', 'api', 'documentation'],
        icon: '📖'
    },

    // ========== 学习资源 ==========
    {
        id: 'freecodecamp',
        name: 'freeCodeCamp',
        url: 'https://www.freecodecamp.org/',
        desc: '免费编程学习平台',
        tags: ['learning', 'course', 'tutorial'],
        icon: '🏕️'
    },
    {
        id: 'codecademy',
        name: 'Codecademy',
        url: 'https://www.codecademy.com/',
        desc: '交互式编程学习',
        tags: ['learning', 'course', 'tutorial'],
        icon: '💻'
    },
    {
        id: 'coursera',
        name: 'Coursera',
        url: 'https://www.coursera.org/',
        desc: '知名大学在线课程',
        tags: ['learning', 'course'],
        icon: '🎓'
    },
    {
        id: 'udemy',
        name: 'Udemy',
        url: 'https://www.udemy.com/',
        desc: '在线技能学习平台',
        tags: ['learning', 'course'],
        icon: '🎓'
    },
    {
        id: 'scrimba',
        name: 'Scrimba',
        url: 'https://scrimba.com/',
        desc: '交互式视频编程课程',
        tags: ['learning', 'course', 'frontend'],
        icon: '🎬'
    },
    {
        id: 'frontendmasters',
        name: 'Frontend Masters',
        url: 'https://frontendmasters.com/',
        desc: '前端进阶课程平台',
        tags: ['learning', 'course', 'frontend'],
        icon: '👑'
    },
    {
        id: 'egghead',
        name: 'egghead.io',
        url: 'https://egghead.io/',
        desc: '高级JavaScript视频教程',
        tags: ['learning', 'course', 'javascript'],
        icon: '🥚'
    },
    {
        id: 'css-tricks',
        name: 'CSS-Tricks',
        url: 'https://css-tricks.com/',
        desc: 'CSS技巧和教程',
        tags: ['learning', 'tutorial', 'css'],
        icon: '🎨'
    },
    {
        id: 'webdev',
        name: 'web.dev',
        url: 'https://web.dev/',
        desc: 'Google Web开发者学习平台',
        tags: ['learning', 'tutorial', 'frontend'],
        icon: '🌐'
    },
    {
        id: 'javascriptinfo',
        name: 'JavaScript.info',
        url: 'https://javascript.info/',
        desc: '现代JavaScript教程',
        tags: ['learning', 'tutorial', 'javascript'],
        icon: '📚'
    },
    {
        id: 'eloquentjavascript',
        name: 'Eloquent JavaScript',
        url: 'https://eloquentjavascript.net/',
        desc: '经典JavaScript教材（免费在线）',
        tags: ['learning', 'book', 'javascript'],
        icon: '📖'
    },
    {
        id: 'cs50',
        name: 'CS50',
        url: 'https://cs50.harvard.edu/',
        desc: '哈佛计算机科学入门课程',
        tags: ['learning', 'course', 'cs'],
        icon: '🎓'
    },
    {
        id: 'mitocw',
        name: 'MIT OpenCourseWare',
        url: 'https://ocw.mit.edu/',
        desc: 'MIT开放课程',
        tags: ['learning', 'course', 'cs'],
        icon: '🎓'
    },
    {
        id: 'khanacademy',
        name: 'Khan Academy',
        url: 'https://www.khanacademy.org/',
        desc: '免费教育平台',
        tags: ['learning', 'course'],
        icon: '🏫'
    },
    {
        id: 'theodinproject',
        name: 'The Odin Project',
        url: 'https://www.theodinproject.com/',
        desc: '免费全栈Web开发课程',
        tags: ['learning', 'course', 'fullstack'],
        icon: '🔱'
    },
    {
        id: 'roadmap',
        name: 'Developer Roadmaps',
        url: 'https://roadmap.sh/',
        desc: '开发者学习路线图',
        tags: ['learning', 'guide'],
        icon: '🗺️'
    },
    {
        id: 'w3schools',
        name: 'W3Schools',
        url: 'https://www.w3schools.com/',
        desc: 'Web技术入门教程',
        tags: ['learning', 'tutorial', 'web'],
        icon: '📘'
    },
    {
        id: 'mozilla-hacks',
        name: 'Mozilla Hacks',
        url: 'https://hacks.mozilla.org/',
        desc: 'Mozilla开发者博客',
        tags: ['learning', 'blog', 'frontend'],
        icon: '🦊'
    },
    {
        id: 'devto',
        name: 'Dev.to',
        url: 'https://dev.to/',
        desc: '开发者社区和博客平台',
        tags: ['community', 'blog', 'learning'],
        icon: '📰'
    },
    {
        id: 'medium',
        name: 'Medium',
        url: 'https://medium.com/',
        desc: '优质技术文章平台',
        tags: ['blog', 'learning'],
        icon: '📄'
    },
    {
        id: 'smashingmagazine',
        name: 'Smashing Magazine',
        url: 'https://www.smashingmagazine.com/',
        desc: 'Web设计和开发杂志',
        tags: ['learning', 'blog', 'frontend', 'design'],
        icon: '💥'
    },
    {
        id: 'alistapart',
        name: 'A List Apart',
        url: 'https://alistapart.com/',
        desc: 'Web标准和技术文章',
        tags: ['learning', 'blog', 'frontend'],
        icon: '📚'
    },

    // ========== 开源社区 ==========
    {
        id: 'stackoverflow',
        name: 'Stack Overflow',
        url: 'https://stackoverflow.com/',
        desc: '程序员问答社区',
        tags: ['community', 'qa', 'learning'],
        icon: '❓'
    },
    {
        id: 'v2ex',
        name: 'V2EX',
        url: 'https://www.v2ex.com/',
        desc: '创意工作者社区',
        tags: ['community', 'forum'],
        icon: '💬'
    },
    {
        id: 'juejin',
        name: '掘金',
        url: 'https://juejin.cn/',
        desc: '中文技术社区',
        tags: ['community', 'blog', 'learning'],
        icon: '⛏️'
    },
    {
        id: 'segmentfault',
        name: 'SegmentFault',
        url: 'https://segmentfault.com/',
        desc: '中文开发者问答社区',
        tags: ['community', 'qa'],
        icon: '💭'
    },
    {
        id: 'zhihu',
        name: '知乎',
        url: 'https://www.zhihu.com/',
        desc: '中文问答社区',
        tags: ['community', 'qa'],
        icon: '❓'
    },
    {
        id: 'csdn',
        name: 'CSDN',
        url: 'https://www.csdn.net/',
        desc: '中文IT技术社区',
        tags: ['community', 'blog'],
        icon: '💻'
    },
    {
        id: 'oschina',
        name: '开源中国',
        url: 'https://www.oschina.net/',
        desc: '中文开源技术社区',
        tags: ['community', 'opensource'],
        icon: '🇨🇳'
    },
    {
        id: 'hackernews',
        name: 'Hacker News',
        url: 'https://news.ycombinator.com/',
        desc: 'Y Combinator技术新闻',
        tags: ['community', 'news'],
        icon: '📰'
    },
    {
        id: 'reddit-programming',
        name: 'r/programming',
        url: 'https://www.reddit.com/r/programming/',
        desc: 'Reddit编程版块',
        tags: ['community', 'news'],
        icon: '🔴'
    },
    {
        id: 'producthunt',
        name: 'Product Hunt',
        url: 'https://www.producthunt.com/',
        desc: '新产品发现平台',
        tags: ['community', 'news', 'tool'],
        icon: '🚀'
    },
    {
        id: 'indiehackers',
        name: 'Indie Hackers',
        url: 'https://www.indiehackers.com/',
        desc: '独立开发者社区',
        tags: ['community', 'entrepreneurship'],
        icon: '💰'
    },
    {
        id: 'hashnode',
        name: 'Hashnode',
        url: 'https://hashnode.com/',
        desc: '开发者博客平台',
        tags: ['community', 'blog'],
        icon: '✏️'
    },
    {
        id: 'dailydev',
        name: 'daily.dev',
        url: 'https://daily.dev/',
        desc: '开发者新闻聚合',
        tags: ['community', 'news'],
        icon: '📰'
    },

    // ========== 云服务 ==========
    {
        id: 'aws',
        name: 'AWS',
        url: 'https://aws.amazon.com/',
        desc: '亚马逊云服务',
        tags: ['cloud', 'hosting', 'server'],
        icon: '☁️'
    },
    {
        id: 'vercel',
        name: 'Vercel',
        url: 'https://vercel.com/',
        desc: '前端部署平台，Next.js官方',
        tags: ['cloud', 'hosting', 'frontend'],
        icon: '▲'
    },
    {
        id: 'netlify',
        name: 'Netlify',
        url: 'https://www.netlify.com/',
        desc: '静态网站托管和部署',
        tags: ['cloud', 'hosting', 'frontend'],
        icon: '🌐'
    },
    {
        id: 'cloudflare',
        name: 'Cloudflare',
        url: 'https://www.cloudflare.com/',
        desc: 'CDN、DNS、安全防护',
        tags: ['cloud', 'cdn', 'security'],
        icon: '🟠'
    },
    {
        id: 'heroku',
        name: 'Heroku',
        url: 'https://www.heroku.com/',
        desc: '应用托管平台',
        tags: ['cloud', 'hosting', 'backend'],
        icon: '🟣'
    },
    {
        id: 'railway',
        name: 'Railway',
        url: 'https://railway.app/',
        desc: '应用部署基础设施',
        tags: ['cloud', 'hosting', 'backend'],
        icon: '🚂'
    },
    {
        id: 'render',
        name: 'Render',
        url: 'https://render.com/',
        desc: '现代云托管服务',
        tags: ['cloud', 'hosting', 'backend'],
        icon: '🎨'
    },
    {
        id: 'fly',
        name: 'Fly.io',
        url: 'https://fly.io/',
        desc: '全球应用托管平台',
        tags: ['cloud', 'hosting'],
        icon: '🪰'
    },
    {
        id: 'supabase',
        name: 'Supabase',
        url: 'https://supabase.com/',
        desc: '开源Firebase替代品',
        tags: ['cloud', 'database', 'backend'],
        icon: '⚡'
    },
    {
        id: 'firebase',
        name: 'Firebase',
        url: 'https://firebase.google.com/',
        desc: 'Google应用开发平台',
        tags: ['cloud', 'database', 'backend', 'mobile'],
        icon: '🔥'
    },
    {
        id: 'aliyun',
        name: '阿里云',
        url: 'https://www.aliyun.com/',
        desc: '国内领先云服务提供商',
        tags: ['cloud', 'hosting', 'server'],
        icon: '☁️'
    },
    {
        id: 'tencentcloud',
        name: '腾讯云',
        url: 'https://cloud.tencent.com/',
        desc: '腾讯云服务',
        tags: ['cloud', 'hosting', 'server'],
        icon: '☁️'
    },
    {
        id: 'namecheap',
        name: 'Namecheap',
        url: 'https://www.namecheap.com/',
        desc: '域名注册和托管',
        tags: ['cloud', 'domain'],
        icon: '🌐'
    },
    {
        id: 'godaddy',
        name: 'GoDaddy',
        url: 'https://www.godaddy.com/',
        desc: '域名和主机服务',
        tags: ['cloud', 'domain'],
        icon: '🌐'
    },
    {
        id: 'letsencrypt',
        name: "Let's Encrypt",
        url: 'https://letsencrypt.org/',
        desc: '免费SSL证书',
        tags: ['cloud', 'security'],
        icon: '🔒'
    },
    {
        id: 'certbot',
        name: 'Certbot',
        url: 'https://certbot.eff.org/',
        desc: '自动配置HTTPS工具',
        tags: ['cloud', 'security', 'tool'],
        icon: '🔒'
    },
    {
        id: 'sentry',
        name: 'Sentry',
        url: 'https://sentry.io/',
        desc: '错误监控和性能追踪',
        tags: ['cloud', 'monitoring'],
        icon: '🐛'
    },
    {
        id: 'datadog',
        name: 'Datadog',
        url: 'https://www.datadoghq.com/',
        desc: '云监控和分析平台',
        tags: ['cloud', 'monitoring'],
        icon: '🐶'
    },
    {
        id: 'newrelic',
        name: 'New Relic',
        url: 'https://newrelic.com/',
        desc: '应用性能监控',
        tags: ['cloud', 'monitoring'],
        icon: '📊'
    },
    {
        id: 'logrocket',
        name: 'LogRocket',
        url: 'https://logrocket.com/',
        desc: '前端性能监控',
        tags: ['cloud', 'monitoring', 'frontend'],
        icon: '🚀'
    },
    {
        id: 'umami',
        name: 'Umami',
        url: 'https://umami.is/',
        desc: '开源网站分析工具',
        tags: ['cloud', 'analytics', 'opensource'],
        icon: '🍜'
    },

    // ========== API & 数据 ==========
    {
        id: 'rapidapi',
        name: 'RapidAPI',
        url: 'https://rapidapi.com/',
        desc: 'API市场平台',
        tags: ['api', 'tool'],
        icon: '⚡'
    },
    {
        id: 'publicapis',
        name: 'Public APIs',
        url: 'https://github.com/public-apis/public-apis',
        desc: '免费公共API合集',
        tags: ['api', 'opensource'],
        icon: '📚'
    },
    {
        id: 'jsonplaceholder',
        name: 'JSONPlaceholder',
        url: 'https://jsonplaceholder.typicode.com/',
        desc: '假数据REST API',
        tags: ['api', 'test', 'json'],
        icon: '📝'
    },
    {
        id: 'reqres',
        name: 'Reqres',
        url: 'https://reqres.in/',
        desc: '模拟API测试工具',
        tags: ['api', 'test'],
        icon: '🔌'
    },
    {
        id: 'randomuser',
        name: 'Random User',
        url: 'https://randomuser.me/',
        desc: '随机用户数据API',
        tags: ['api', 'data'],
        icon: '👤'
    },
    {
        id: 'openweathermap',
        name: 'OpenWeatherMap',
        url: 'https://openweathermap.org/api',
        desc: '天气数据API',
        tags: ['api', 'data'],
        icon: '🌤️'
    },
    {
        id: 'newsapi',
        name: 'NewsAPI',
        url: 'https://newsapi.org/',
        desc: '新闻数据API',
        tags: ['api', 'data'],
        icon: '📰'
    },
    {
        id: 'stripe',
        name: 'Stripe',
        url: 'https://stripe.com/',
        desc: '支付处理API',
        tags: ['api', 'payment'],
        icon: '💳'
    },
    {
        id: 'twilio',
        name: 'Twilio',
        url: 'https://www.twilio.com/',
        desc: '通信API（短信、电话）',
        tags: ['api', 'communication'],
        icon: '☎️'
    },
    {
        id: 'sendgrid',
        name: 'SendGrid',
        url: 'https://sendgrid.com/',
        desc: '邮件发送API',
        tags: ['api', 'email'],
        icon: '📧'
    },
    {
        id: 'mapbox',
        name: 'Mapbox',
        url: 'https://www.mapbox.com/',
        desc: '地图和位置API',
        tags: ['api', 'map'],
        icon: '🗺️'
    },
    {
        id: 'algolia',
        name: 'Algolia',
        url: 'https://www.algolia.com/',
        desc: '搜索即服务API',
        tags: ['api', 'search'],
        icon: '🔍'
    },
    {
        id: 'auth0',
        name: 'Auth0',
        url: 'https://auth0.com/',
        desc: '身份验证和授权服务',
        tags: ['api', 'security', 'auth'],
        icon: '🔐'
    },
    {
        id: 'oauth',
        name: 'OAuth.net',
        url: 'https://oauth.net/',
        desc: 'OAuth标准文档',
        tags: ['api', 'security', 'auth'],
        icon: '🔑'
    },
    {
        id: 'jwt',
        name: 'JWT.io',
        url: 'https://jwt.io/',
        desc: 'JSON Web Token工具',
        tags: ['api', 'security', 'tool'],
        icon: '🔑'
    },
    {
        id: 'mockaroo',
        name: 'Mockaroo',
        url: 'https://www.mockaroo.com/',
        desc: '模拟数据生成器',
        tags: ['api', 'data', 'tool'],
        icon: '🎭'
    },

    // ========== AI & 机器学习 ==========
    {
        id: 'openai',
        name: 'OpenAI',
        url: 'https://openai.com/',
        desc: 'ChatGPT和API提供商',
        tags: ['ai', 'api', 'gpt'],
        icon: '🤖'
    },
    {
        id: 'chatgpt',
        name: 'ChatGPT',
        url: 'https://chat.openai.com/',
        desc: '最强对话AI',
        tags: ['ai', 'gpt', 'tool'],
        icon: '💬'
    },
    {
        id: 'claude',
        name: 'Claude',
        url: 'https://claude.ai/',
        desc: 'Anthropic AI助手',
        tags: ['ai', 'gpt', 'tool'],
        icon: '🧠'
    },
    {
        id: 'copilot',
        name: 'GitHub Copilot',
        url: 'https://github.com/features/copilot',
        desc: 'AI编程助手',
        tags: ['ai', 'devtools', 'editor'],
        icon: '✈️'
    },
    {
        id: 'cursor',
        name: 'Cursor',
        url: 'https://cursor.sh/',
        desc: 'AI驱动的代码编辑器',
        tags: ['ai', 'devtools', 'editor'],
        icon: '✨'
    },
    {
        id: 'huggingface',
        name: 'Hugging Face',
        url: 'https://huggingface.co/',
        desc: 'AI模型和数据集平台',
        tags: ['ai', 'ml', 'opensource'],
        icon: '🤗'
    },
    {
        id: 'tensorflow',
        name: 'TensorFlow',
        url: 'https://www.tensorflow.org/',
        desc: 'Google机器学习框架',
        tags: ['ai', 'ml', 'framework'],
        icon: '🧠'
    },
    {
        id: 'pytorch',
        name: 'PyTorch',
        url: 'https://pytorch.org/',
        desc: 'Facebook深度学习框架',
        tags: ['ai', 'ml', 'framework'],
        icon: '🔥'
    },
    {
        id: 'langchain',
        name: 'LangChain',
        url: 'https://www.langchain.com/',
        desc: 'LLM应用开发框架',
        tags: ['ai', 'ml', 'framework'],
        icon: '⛓️'
    },
    {
        id: 'vercel-ai',
        name: 'Vercel AI SDK',
        url: 'https://sdk.vercel.ai/',
        desc: 'AI应用开发工具包',
        tags: ['ai', 'api', 'javascript'],
        icon: '▲'
    },
    {
        id: 'midjourney',
        name: 'Midjourney',
        url: 'https://www.midjourney.com/',
        desc: 'AI图像生成',
        tags: ['ai', 'image', 'design'],
        icon: '🎨'
    },
    {
        id: 'stability',
        name: 'Stability AI',
        url: 'https://stability.ai/',
        desc: '开源图像生成模型',
        tags: ['ai', 'image', 'opensource'],
        icon: '🖼️'
    },
    {
        id: 'replicate',
        name: 'Replicate',
        url: 'https://replicate.com/',
        desc: '运行开源AI模型',
        tags: ['ai', 'api', 'ml'],
        icon: '🔁'
    },
    {
        id: 'phind',
        name: 'Phind',
        url: 'https://www.phind.com/',
        desc: '开发者AI搜索引擎',
        tags: ['ai', 'search', 'tool'],
        icon: '🔍'
    },
    {
        id: 'perplexity',
        name: 'Perplexity',
        url: 'https://www.perplexity.ai/',
        desc: 'AI搜索引擎',
        tags: ['ai', 'search', 'tool'],
        icon: '❓'
    },
    {
        id: 'v0',
        name: 'v0.dev',
        url: 'https://v0.dev/',
        desc: 'Vercel AI生成UI',
        tags: ['ai', 'design', 'frontend'],
        icon: '🎨'
    },
    {
        id: 'components-ai',
        name: 'Components AI',
        url: 'https://components.ai/',
        desc: 'AI生成设计系统',
        tags: ['ai', 'design', 'tool'],
        icon: '🎨'
    },
    {
        id: 'tabnine',
        name: 'Tabnine',
        url: 'https://www.tabnine.com/',
        desc: 'AI代码补全工具',
        tags: ['ai', 'devtools', 'editor'],
        icon: '📝'
    },
    {
        id: 'sourcegraph',
        name: 'Sourcegraph',
        url: 'https://sourcegraph.com/',
        desc: 'AI代码搜索和理解',
        tags: ['ai', 'devtools', 'search'],
        icon: '🔍'
    },
    {
        id: 'agent-qa',
        name: 'Agent QA',
        url: 'https://github.com/vostride/agent-qa',
        desc: '通过CLI和MCP运行自然语言Web、移动端及API测试，并保留可回放的执行证据；当前版本采用FSL-1.1-ALv2，两年后转为Apache-2.0',
        tags: ['ai', 'devtools', 'test', 'mobile'],
        icon: '🧪'
    },

    // ========== 大佬工作流推荐 ==========
    {
        id: 'theprimeagen-workflow',
        name: 'ThePrimeagen 工作流',
        url: 'https://www.youtube.com/@ThePrimeagen',
        desc: 'Neovim + tmux + Linux 终端极客工作流，高性能编程环境配置，键位映射优化大师',
        tags: ['proworkflows', 'devtools', 'editor'],
        icon: '👾',
        proInfo: {
            name: 'ThePrimeagen',
            title: 'Netflix 性能工程师 / 极客流',
            tools: ['Neovim', 'tmux', 'Arch Linux', 'Rust', 'TypeScript'],
            philosophy: '键盘流、极致效率、终端优先'
        }
    },
    {
        id: 'kentcdodds-workflow',
        name: 'Kent C. Dodds 工作流',
        url: 'https://kentcdodds.com/',
        desc: 'React 测试驱动开发工作流，EpicWeb 创始人，重视测试和自动化，VS Code 重度用户',
        tags: ['proworkflows', 'frontend', 'devtools'],
        icon: '🧪',
        proInfo: {
            name: 'Kent C. Dodds',
            title: 'EpicWeb 创始人 / React 专家',
            tools: ['VS Code', 'React', 'Testing Library', 'Playwright', 'Remix'],
            philosophy: '测试优先、教学驱动、开源贡献'
        }
    },
    {
        id: 'dan-abramov-workflow',
        name: 'Dan Abramov 工作流',
        url: 'https://overreacted.io/',
        desc: 'React 核心团队成员，注重代码质量和思考深度，简约而优雅的开发环境配置',
        tags: ['proworkflows', 'frontend', 'devtools'],
        icon: '⚛️',
        proInfo: {
            name: 'Dan Abramov',
            title: 'React 核心团队 / Redux 作者',
            tools: ['VS Code', 'React', 'JavaScript', 'TypeScript', 'Node.js'],
            philosophy: '深度思考、简约至上、组件化思维'
        }
    },
    {
        id: 'ryan-dahl-workflow',
        name: 'Ryan Dahl 工作流',
        url: 'https://tinyclouds.org/',
        desc: 'Node.js 和 Deno 创造者，Rust + TypeScript 技术栈，极简主义命令行工具流',
        tags: ['proworkflows', 'backend', 'devtools'],
        icon: '🦕',
        proInfo: {
            name: 'Ryan Dahl',
            title: 'Node.js & Deno 创造者',
            tools: ['Deno', 'Rust', 'TypeScript', 'Vim', 'Linux'],
            philosophy: '安全优先、简单即美、标准之上'
        }
    },
    {
        id: 'simon-willison-workflow',
        name: 'Simon Willison 工作流',
        url: 'https://simonwillison.net/',
        desc: 'AI 辅助编程先驱，Datasette 创始人，Python + LLM 工具链，博客驱动开发',
        tags: ['proworkflows', 'ai', 'backend'],
        icon: '🐍',
        proInfo: {
            name: 'Simon Willison',
            title: 'Datasette 创始人 / Django 联合创始人',
            tools: ['Python', 'Datasette', 'LLM', 'GitHub Copilot', 'SQLite'],
            philosophy: 'AI 增强、数据驱动、快速原型'
        }
    },
    {
        id: 'fireship-workflow',
        name: 'Fireship 工作流',
        url: 'https://fireship.io/',
        desc: '现代 Web 开发速通教程，Angular 专家转全栈，VS Code + Chrome DevTools 极致运用',
        tags: ['proworkflows', 'frontend', 'learning'],
        icon: '🔥',
        proInfo: {
            name: 'Jeff Delaney (Fireship)',
            title: 'Fireship.io 创始人',
            tools: ['VS Code', 'Angular', 'Firebase', 'TypeScript', 'Node.js'],
            philosophy: '快速学习、实战为王、现代工具链'
        }
    },
    {
        id: 't3dotgg-workflow',
        name: 'Theo (t3dotgg) 工作流',
        url: 'https://www.youtube.com/@t3dotgg',
        desc: 'T3 Stack 推广者，Next.js + tRPC + Prisma 全栈工作流，现代 TypeScript 生态倡导者',
        tags: ['proworkflows', 'frontend', 'backend'],
        icon: '📐',
        proInfo: {
            name: 'Theo Browne',
            title: 'T3 Stack / Ping.gg 创始人',
            tools: ['Next.js', 'TypeScript', 'tRPC', 'Prisma', 'TailwindCSS'],
            philosophy: '类型安全、全栈 TypeScript、现代 Web'
        }
    },
    {
        id: 'jason-lengstorf-workflow',
        name: 'Jason Lengstorf 工作流',
        url: 'https://www.learnwithjason.dev/',
        desc: 'Learn With Jason 直播教学平台，Jamstack 专家，Netlify 开发者体验VP，重视内容创作',
        tags: ['proworkflows', 'frontend', 'community'],
        icon: '🎸',
        proInfo: {
            name: 'Jason Lengstorf',
            title: 'Learn With Jason 主持人 / Netlify DX VP',
            tools: ['React', 'Svelte', 'Astro', '11ty', 'Netlify'],
            philosophy: '边教边学、内容创作、社区优先'
        }
    },
    {
        id: 'shawn-wang-workflow',
        name: 'Shawn Wang (swyx) 工作流',
        url: 'https://www.swyx.io/',
        desc: '开发者体验 (DX) 专家，TypeScript 布道者，Cursor 和 AI 工具早期采用者，Latent Space 播客主持',
        tags: ['proworkflows', 'devtools', 'ai'],
        icon: '🎙️',
        proInfo: {
            name: 'Shawn Wang (swyx)',
            title: 'DX 专家 / smol.ai 创始人',
            tools: ['Cursor', 'TypeScript', 'React', 'Svelte', 'AI Tools'],
            philosophy: '开发者体验、AI 赋能、终身学习'
        }
    },
    {
        id: 'cassidoo-workflow',
        name: 'Cassidy Williams 工作flow',
        url: 'https://cassidoo.co/',
        desc: 'Contenda 创始人，React 核心社区成员，代码 Newsletter 作者，React + Remix 工作流',
        tags: ['proworkflows', 'frontend', 'community'],
        icon: '🎯',
        proInfo: {
            name: 'Cassidy Williams',
            title: 'Contenda 创始人 / React 社区',
            tools: ['React', 'Remix', 'Netlify', 'TypeScript', 'GraphQL'],
            philosophy: '代码即内容、社区建设、持续输出'
        }
    },
    {
        id: 'traversy-workflow',
        name: 'Brad Traversy 工作流',
        url: 'https://www.traversymedia.com/',
        desc: 'Traversy Media 创始人，全栈 Web 开发教程大神，MERN 栈推广者，实用主义工作流',
        tags: ['proworkflows', 'frontend', 'backend'],
        icon: '💻',
        proInfo: {
            name: 'Brad Traversy',
            title: 'Traversy Media 创始人',
            tools: ['VS Code', 'MERN Stack', 'Next.js', 'TailwindCSS', 'Node.js'],
            philosophy: '实用至上、全栈精通、教学相长'
        }
    },
    {
        id: 'sindre-sorhus-workflow',
        name: 'Sindre Sorhus 工作流',
        url: 'https://sindresorhus.com/',
        desc: 'Node.js 模块之王，1000+ npm 包作者，Swift + macOS 开发，极简主义和自动化践行者',
        tags: ['proworkflows', 'devtools', 'backend'],
        icon: '🦄',
        proInfo: {
            name: 'Sindre Sorhus',
            title: '开源超级贡献者 / npm 模块之王',
            tools: ['Node.js', 'Swift', 'macOS', 'Automation', 'CLI'],
            philosophy: '自动化一切、极简设计、高质量代码'
        }
    }
];

// ==================== 工具函数 ====================

/**
 * 获取模块中的网站
 * @param {string} moduleId - 模块ID
 * @returns {Array} 该模块的网站列表
 */
function getSitesByModule(moduleId) {
    const module = MODULES[moduleId];
    if (!module) return [];

    return SITES_DATABASE.filter(site =>
        site.tags.some(tag => module.tags.includes(tag))
    );
}

/**
 * 根据标签搜索网站
 * @param {string} tag - 标签
 * @returns {Array} 匹配的网站列表
 */
function getSitesByTag(tag) {
    return SITES_DATABASE.filter(site =>
        site.tags.includes(tag)
    );
}

/**
 * 全局搜索
 * @param {string} query - 搜索词
 * @returns {Array} 匹配的网站列表
 */
function searchSites(query) {
    const lowerQuery = query.toLowerCase();
    return SITES_DATABASE.filter(site =>
        site.name.toLowerCase().includes(lowerQuery) ||
        site.desc.toLowerCase().includes(lowerQuery) ||
        site.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
}

/**
 * 获取所有标签
 * @returns {Array} 去重后的标签列表
 */
function getAllTags() {
    const tags = new Set();
    SITES_DATABASE.forEach(site => {
        site.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
}

/**
 * 获取推荐网站（随机）
 * @param {number} count - 数量
 * @returns {Array} 随机网站列表
 */
function getRandomSites(count = 8) {
    const shuffled = [...SITES_DATABASE].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

/**
 * 获取热门网站（按常用程度，这里简单取前20）
 * @returns {Array} 热门网站列表
 */
function getPopularSites() {
    const popularIds = [
        'github', 'stackoverflow', 'mdn', 'vscode', 'react', 'vue',
        'nodejs', 'docker', 'vercel', 'chatgpt', 'copilot', 'figma',
        'tailwind', 'typescript', 'nextjs', 'vscode'
    ];

    return SITES_DATABASE.filter(site => popularIds.includes(site.id));
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        MODULES,
        SITES_DATABASE,
        getSitesByModule,
        getSitesByTag,
        searchSites,
        getAllTags,
        getRandomSites,
        getPopularSites
    };
}
