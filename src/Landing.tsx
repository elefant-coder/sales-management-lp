import { useEffect, useState, useRef } from "react";

import { Button } from "./components/ui/button";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  Lightning,
  ChartLineUp,
  Users,
  Target,
  DeviceMobile,
  Clock,
  TrendUp,
  Star,
  CaretRight,
  CaretDown,
  Check,
  Play,
  ArrowRight,
  Sparkle,
  ChartBar,
  Rocket,
  ArrowsClockwise,
  Envelope,
  Gear,
  UserPlus,
} from "@phosphor-icons/react";

// ========================================
// プレミアムアニメーション設定
// ========================================
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

// ========================================
// 3Dチルトカードコンポーネント
// ========================================
function TiltCard({ 
  children, 
  className = "",
  tiltAmount = 10,
}: { 
  children: React.ReactNode; 
  className?: string;
  tiltAmount?: number;
}) {
  const [transform, setTransform] = useState("");
  const [shine, setShine] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -tiltAmount;
    const rotateY = ((x - centerX) / centerX) * tiltAmount;
    
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    setShine({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setTransform("");
    setShine({ x: 50, y: 50 });
  };

  return (
    <div
      className={`relative transition-transform duration-200 ease-out ${className}`}
      style={{ transform }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* シャインエフェクト */}
      <div 
        className="absolute inset-0 rounded-[inherit] pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, rgba(255,255,255,0.15) 0%, transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

// ========================================
// カウントアップアニメーション（改良版）
// ========================================
function CountUp({ 
  end, 
  duration = 2, 
  suffix = "" 
}: { 
  end: number; 
  duration?: number; 
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // イージング: easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(eased * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ========================================
// グラデーションテキストコンポーネント
// ========================================
function GradientText({ 
  children, 
  className = "" 
}: { 
  children: React.ReactNode; 
  className?: string;
}) {
  return (
    <span className={`bg-gradient-to-r from-primary via-blue-500 to-violet-500 bg-clip-text text-transparent ${className}`}>
      {children}
    </span>
  );
}

// ========================================
// 背景グリッドパターン
// ========================================
function GridPattern() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
}

// ========================================
// フローティングオーブ（背景装飾）
// ========================================
function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div 
        className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div 
        className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-blue-500/15 rounded-full blur-[120px]"
        animate={{
          x: [0, -40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-[80px]"
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

// ========================================
// メインコンポーネント
// ========================================
export default function Landing() {
  const handleCTA = () => window.location.href = "/auth";
  const { scrollY } = useScroll();
  const [showFloatingCTA, setShowFloatingCTA] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // パララックス用
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingCTA(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const faqItems = [
    {
      q: "無料プランでどこまで使えますか？",
      a: "基本的な日報入力、個人のダッシュボード、週次レポートが無料でご利用いただけます。チーム機能や詳細分析は有料プランになります。"
    },
    {
      q: "データのセキュリティは大丈夫ですか？",
      a: "はい。データは暗号化して保存され、テナント分離により他社のデータと完全に分離されています。定期的なセキュリティ監査も実施しています。"
    },
    {
      q: "既存のExcelデータは移行できますか？",
      a: "CSVインポート機能で過去のデータを一括登録できます。サポートチームが移行をお手伝いすることも可能です。"
    },
    {
      q: "契約期間の縛りはありますか？",
      a: "月額プランは1ヶ月単位でいつでも解約可能です。年額プランは2ヶ月分お得になります。"
    }
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* ========================================
          固定ナビゲーション
      ======================================== */}
      <motion.nav 
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div
          className="absolute inset-0 bg-background/80 backdrop-blur-xl border-b border-border/50"
          style={{
            opacity: useTransform(scrollY, [0, 100], [0, 1]),
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
                <ChartLineUp className="w-5 h-5 text-white" weight="bold" />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-br from-primary to-violet-600 rounded-xl blur opacity-30" />
            </div>
            <span className="font-bold text-xl tracking-tight">Sales Manager</span>
          </motion.div>
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleCTA}
              className="hidden sm:inline-flex font-medium"
            >
              ログイン
            </Button>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button 
                onClick={handleCTA}
                size="sm"
                className="font-semibold bg-gradient-to-r from-primary to-violet-600 hover:from-primary/90 hover:to-violet-600/90 shadow-lg shadow-primary/25"
              >
                無料で始める
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* ========================================
          フローティングCTA
      ======================================== */}
      <AnimatePresence>
        {showFloatingCTA && (
          <motion.div 
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button 
                size="lg"
                onClick={handleCTA}
                className="h-14 px-8 text-lg font-bold rounded-full bg-gradient-to-r from-primary to-violet-600 shadow-2xl shadow-primary/30 hover:shadow-primary/40 transition-shadow group"
              >
                無料で始める
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" weight="bold" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================
          ヒーローセクション
      ======================================== */}
      <section className="relative min-h-[100svh] flex flex-col justify-center items-center px-4 pt-24 pb-16 overflow-hidden">
        <FloatingOrbs />
        <GridPattern />
        
        <motion.div 
          className="text-center relative z-10 max-w-5xl mx-auto"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* バッジ */}
            <motion.div 
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary/10 to-violet-500/10 border border-primary/20 rounded-full text-sm font-medium mb-8 backdrop-blur-sm"
            >
              <Sparkle className="w-4 h-4 text-primary" weight="fill" />
              <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                日報入力がたった3タップで完了
              </span>
            </motion.div>

            {/* メインコピー */}
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-8"
            >
              <span className="block">営業の数字を</span>
              <span className="block mt-3">
                <GradientText>一瞬で</GradientText>
                <span>把握する</span>
              </span>
            </motion.h1>

            {/* サブコピー */}
            <motion.p 
              variants={fadeInUp}
              className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              スマホで<span className="font-semibold text-foreground">3タップ</span>で日報完了。
              <br className="hidden sm:inline" />
              入力した瞬間にチーム全体の数字が<span className="font-semibold text-foreground">リアルタイム</span>で可視化。
            </motion.p>

            {/* CTA群 */}
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
            >
              <motion.div 
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(var(--primary-rgb), 0.4)" }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  size="lg" 
                  onClick={handleCTA}
                  className="h-16 px-10 sm:px-14 text-lg sm:text-xl font-bold rounded-full bg-gradient-to-r from-primary to-violet-600 shadow-xl shadow-primary/25 w-full sm:w-auto group"
                >
                  無料で始める
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" weight="bold" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                  className="h-14 px-8 text-lg font-semibold rounded-full border-2 w-full sm:w-auto group backdrop-blur-sm"
                >
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" weight="fill" />
                  機能を見る
                </Button>
              </motion.div>
            </motion.div>

            {/* 信頼バッジ */}
            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
            >
              {[
                "クレジットカード不要",
                "即日利用可能",
                "14日間無料トライアル"
              ].map((text) => (
                <span key={text} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-500" weight="bold" />
                  </div>
                  {text}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* スクロール誘導 */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <CaretDown className="w-8 h-8 text-muted-foreground/40" weight="bold" />
        </motion.div>
      </section>

      {/* ========================================
          社会的証明
      ======================================== */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-muted/50 to-muted/30" />
        
        <motion.div 
          className="max-w-6xl mx-auto relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {/* 数字の実績 */}
          <motion.div 
            variants={fadeInUp}
            className="grid grid-cols-3 gap-4 sm:gap-8 mb-16"
          >
            {[
              { value: 500, suffix: "+", label: "導入企業数" },
              { value: 98, suffix: "%", label: "継続率" },
              { value: 85, suffix: "%", label: "入力時間削減" },
            ].map((stat, i) => (
              <TiltCard key={i} tiltAmount={5}>
                <div className="bg-background/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-8 text-center border border-border/50 shadow-xl shadow-black/5">
                  <div className="text-3xl sm:text-4xl md:text-5xl font-black">
                    <GradientText>
                      <CountUp end={stat.value} suffix={stat.suffix} />
                    </GradientText>
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-2 font-medium">{stat.label}</div>
                </div>
              </TiltCard>
            ))}
          </motion.div>

          {/* 企業ロゴ */}
          <motion.div variants={fadeInUp} className="text-center">
            <p className="text-sm text-muted-foreground mb-8 font-medium">多くの企業様にご利用いただいています</p>
            <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-30">
              {[1,2,3,4,5,6].map((i) => (
                <div key={i} className="w-20 sm:w-28 h-8 sm:h-10 bg-foreground/20 rounded-lg" />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ========================================
          課題提起
      ======================================== */}
      <section className="py-24 sm:py-32 px-4 relative">
        <GridPattern />
        
        <motion.div 
          className="max-w-4xl mx-auto relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              こんな<GradientText>悩み</GradientText>、ありませんか？
            </h2>
            <p className="text-muted-foreground">営業チームの「あるある」な課題</p>
          </motion.div>

          <div className="space-y-4 sm:space-y-5">
            {[
              { 
                emoji: "😩", 
                title: "日報を書くのが面倒すぎる",
                desc: "毎日PCを開いて長文を書く。夜遅くまで残業して日報...これじゃ本末転倒。",
                color: "from-red-500/20 to-red-500/5",
                borderColor: "border-red-500/30",
              },
              { 
                emoji: "📊", 
                title: "数字がバラバラで把握できない",
                desc: "Excel、スプレッドシート、手帳...どこに何があるか分からない。集計に毎週2時間。",
                color: "from-orange-500/20 to-orange-500/5",
                borderColor: "border-orange-500/30",
                offset: true
              },
              { 
                emoji: "👥", 
                title: "チームの動きが見えない",
                desc: "誰がどれだけ動いているか分からない。週1の会議で「え、そうだったの？」",
                color: "from-yellow-500/20 to-yellow-500/5",
                borderColor: "border-yellow-500/30",
              },
              { 
                emoji: "📱", 
                title: "外出先から入力できない",
                desc: "商談終わりにカフェでPC開いて日報...時間も場所も取られる。スマホでサクッと終わらせたい。",
                color: "from-amber-500/20 to-amber-500/5",
                borderColor: "border-amber-500/30",
                offset: true
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
              >
                <TiltCard tiltAmount={3} className={item.offset ? "sm:ml-16 md:ml-28" : ""}>
                  <div 
                    className={`flex items-start gap-4 p-5 sm:p-6 bg-gradient-to-r ${item.color} backdrop-blur-sm rounded-2xl border ${item.borderColor} shadow-lg`}
                  >
                    <span className="text-3xl sm:text-4xl shrink-0">{item.emoji}</span>
                    <div>
                      <p className="text-base sm:text-lg font-bold mb-1">{item.title}</p>
                      <p className="text-sm sm:text-base text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ========================================
          解決策
      ======================================== */}
      <section className="py-24 sm:py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/10 to-violet-500/5" />
        <FloatingOrbs />
        
        <motion.div 
          className="max-w-4xl mx-auto text-center relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div 
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary/10 to-violet-500/10 border border-primary/20 rounded-full font-medium text-sm mb-10 backdrop-blur-sm"
          >
            <Rocket className="w-4 h-4 text-primary" weight="fill" />
            <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
              だから作りました
            </span>
          </motion.div>

          <motion.h2 
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-black mb-8 leading-tight"
          >
            <GradientText>3タップ</GradientText>で日報完了。
            <br />
            <GradientText>即座に</GradientText>チーム全体がグラフ化。
          </motion.h2>

          <motion.p 
            variants={fadeInUp}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-14"
          >
            スマホでサクッと入力するだけ。
            入力した瞬間にチーム全体の数字がリアルタイムで更新。
            <br />
            もうExcelとにらめっこする必要はありません。
          </motion.p>

          {/* モックUI - プレミアム版 */}
          <motion.div 
            variants={scaleIn}
            className="max-w-sm mx-auto"
          >
            <TiltCard tiltAmount={8}>
              <div className="relative">
                {/* グロー効果 */}
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-violet-500/30 rounded-[2.5rem] blur-2xl opacity-50" />
                
                <div className="relative bg-gradient-to-b from-background to-muted/50 rounded-[2rem] p-5 shadow-2xl border border-border/50 backdrop-blur-sm">
                  <div className="bg-muted/30 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold text-muted-foreground">今日の日報</span>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" weight="fill" />
                        入力時間: 平均30秒
                      </div>
                    </div>
                    
                    {[
                      { label: "訪問数", value: 15, color: "bg-blue-500" },
                      { label: "商談数", value: 5, color: "bg-violet-500" },
                      { label: "受注数", value: 2, color: "bg-green-500" }
                    ].map((item) => (
                      <motion.div 
                        key={item.label}
                        className="flex items-center justify-between p-3.5 bg-background/80 rounded-xl shadow-sm border border-border/30"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${item.color}`} />
                          <span className="text-sm font-medium">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="w-8 h-8 rounded-full bg-muted hover:bg-muted/80 text-foreground font-bold text-lg transition-colors">-</button>
                          <span className="text-xl font-bold w-10 text-center">{item.value}</span>
                          <button className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-violet-600 text-white font-bold text-lg hover:opacity-90 transition-opacity shadow-md">+</button>
                        </div>
                      </motion.div>
                    ))}
                    
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button className="w-full mt-3 h-12 text-base font-bold rounded-xl bg-gradient-to-r from-primary to-violet-600 shadow-lg">
                        <Check className="w-4 h-4 mr-2" weight="bold" />
                        保存する
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </motion.div>
      </section>

      {/* ========================================
          機能紹介
      ======================================== */}
      <section 
        id="features"
        className="py-24 sm:py-32 px-4 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />
        <GridPattern />
        
        <div className="max-w-6xl mx-auto relative">
          <motion.div 
            className="text-center mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            >
              Sales Managerで<GradientText>できること</GradientText>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground">
              シンプルだけど、必要な機能は全部ある
            </motion.p>
          </motion.div>

          {/* メイン機能 */}
          <motion.div 
            className="mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <TiltCard tiltAmount={5}>
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-violet-500/5 to-blue-500/5 rounded-3xl p-8 sm:p-12 border border-primary/10 shadow-xl">
                {/* 装飾 */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/20 to-violet-500/20 rounded-full blur-3xl" />
                
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 relative">
                  <div className="flex-1 text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-violet-500/10 rounded-full text-sm font-semibold mb-6">
                      <DeviceMobile className="w-4 h-4 text-primary" weight="fill" />
                      <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">最速入力</span>
                    </div>
                    
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-5">
                      モバイルで<GradientText>3タップ</GradientText>
                      <br />日報完了
                    </h3>
                    
                    <p className="text-muted-foreground text-lg mb-8">
                      スマホに最適化されたUI。数字をタップするだけ。
                      文章を書く必要なし。移動中でもサクッと完了。
                    </p>
                    
                    <ul className="space-y-4">
                      {[
                        { icon: Gear, text: "カスタマイズ可能なKPI項目" },
                        { icon: Lightning, text: "ワンタップで増減" },
                        { icon: Target, text: "位置情報で自動入力（オプション）" }
                      ].map((item) => (
                        <li key={item.text} className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/25">
                            <item.icon className="w-4 h-4 text-white" weight="fill" />
                          </div>
                          <span className="font-medium">{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex-1 w-full max-w-xs lg:max-w-sm">
                    <div className="relative">
                      <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-violet-500/20 rounded-3xl blur-2xl" />
                      <div className="relative bg-background rounded-2xl p-5 shadow-2xl border border-border/50">
                        <div className="flex items-center justify-between mb-5">
                          <div className="flex items-center gap-2">
                            <ArrowsClockwise className="w-4 h-4 text-green-500" weight="bold" />
                            <span className="text-xs font-medium text-green-500">リアルタイム同期</span>
                          </div>
                        </div>
                        <div className="space-y-2.5">
                          {[
                            { label: "訪問", value: 15, bar: 75 },
                            { label: "商談", value: 5, bar: 50 },
                            { label: "見積", value: 3, bar: 30 },
                            { label: "受注", value: 1, bar: 10 }
                          ].map((item) => (
                            <div key={item.label} className="relative">
                              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                                <span className="text-sm font-medium">{item.label}</span>
                                <span className="font-bold">{item.value}</span>
                              </div>
                              <div className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary to-violet-500 rounded-full transition-all" style={{ width: `${item.bar}%` }} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* サブ機能グリッド */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              {
                icon: ChartBar,
                color: "from-violet-500 to-purple-600",
                shadow: "shadow-violet-500/25",
                title: "リアルタイムダッシュボード",
                desc: "入力した瞬間にグラフ更新。週次・月次の推移、目標達成率が一目でわかる。",
              },
              {
                icon: Users,
                color: "from-green-500 to-emerald-600",
                shadow: "shadow-green-500/25",
                title: "チーム可視化",
                desc: "メンバー全員の進捗をリアルタイム把握。ランキングで健全な競争を促進。",
              },
              {
                icon: Target,
                color: "from-orange-500 to-red-500",
                shadow: "shadow-orange-500/25",
                title: "目標管理",
                desc: "週次・月次の目標設定と達成率可視化。トップセールス基準との比較も。",
              }
            ].map((item) => (
              <motion.div key={item.title} variants={fadeInUp}>
                <TiltCard tiltAmount={8}>
                  <div className="h-full bg-background rounded-2xl p-7 shadow-xl border border-border/50 hover:border-primary/20 transition-colors">
                    <div className={`inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} items-center justify-center mb-5 shadow-lg ${item.shadow}`}>
                      <item.icon className="w-7 h-7 text-white" weight="fill" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ========================================
          使い方の流れ
      ======================================== */}
      <section className="py-24 sm:py-32 px-4 relative">
        <motion.div 
          className="max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              始め方は<GradientText>3ステップ</GradientText>
            </h2>
            <p className="text-muted-foreground">今日から使い始められます</p>
          </motion.div>

          <div className="relative">
            {/* 接続線 */}
            <div className="hidden md:block absolute top-20 left-[16.67%] right-[16.67%] h-1 bg-gradient-to-r from-primary via-violet-500 to-primary rounded-full opacity-20" />
            
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6"
              variants={staggerContainer}
            >
              {[
                { 
                  step: "01", 
                  title: "アカウント作成",
                  desc: "メールアドレスで30秒で登録完了。クレジットカード不要。",
                  icon: Envelope,
                  color: "from-blue-500 to-cyan-500",
                },
                { 
                  step: "02", 
                  title: "KPIを設定",
                  desc: "貴社の営業KPIに合わせてカスタマイズ。テンプレートも用意。",
                  icon: Gear,
                  color: "from-violet-500 to-purple-500",
                },
                { 
                  step: "03", 
                  title: "チームを招待",
                  desc: "URLを共有するだけ。メンバーが参加したら準備完了。",
                  icon: UserPlus,
                  color: "from-green-500 to-emerald-500",
                }
              ].map((item) => (
                <motion.div key={item.step} variants={fadeInUp} className="relative text-center">
                  <div className="relative inline-block mb-8">
                    <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-xl`}>
                      <item.icon className="w-10 h-10 text-white" weight="fill" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background shadow-lg border-2 border-primary flex items-center justify-center">
                      <span className="text-xs font-black text-primary">{item.step}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={fadeInUp} className="text-center mt-16">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button 
                size="lg"
                onClick={handleCTA}
                className="h-14 px-12 text-lg font-bold rounded-full bg-gradient-to-r from-primary to-violet-600 shadow-xl shadow-primary/25 group"
              >
                今すぐ始める
                <CaretRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" weight="bold" />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ========================================
          お客様の声
      ======================================== */}
      <section className="py-24 sm:py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-muted/50 to-muted/30" />
        
        <motion.div 
          className="max-w-5xl mx-auto relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              導入企業の<GradientText>声</GradientText>
            </h2>
            <p className="text-muted-foreground">実際に使っている方々からの評価</p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={staggerContainer}
          >
            {[
              {
                quote: "日報の入力時間が1/10になりました。営業の時間を営業に使えるようになった。",
                name: "田中 太郎",
                role: "営業マネージャー",
                company: "株式会社A",
                metric: "入力時間 90%削減"
              },
              {
                quote: "Excel管理から卒業できた。リアルタイムで数字が見えるので、週次会議の準備が不要に。",
                name: "佐藤 花子",
                role: "営業部長",
                company: "B株式会社",
                metric: "会議準備 週2時間削減"
              }
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <TiltCard tiltAmount={5}>
                  <div className="h-full bg-background rounded-2xl p-7 sm:p-8 shadow-xl border border-border/50 relative overflow-hidden">
                    {/* 装飾 */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-violet-500/10 rounded-full blur-2xl" />
                    
                    <div className="relative">
                      <div className="flex mb-4">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className="w-5 h-5 text-yellow-500" weight="fill" />
                        ))}
                      </div>
                      
                      <blockquote className="text-lg font-medium mb-6 leading-relaxed">
                        "{item.quote}"
                      </blockquote>
                      
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-violet-500/20 flex items-center justify-center text-2xl">
                          👤
                        </div>
                        <div>
                          <div className="font-bold">{item.name}</div>
                          <div className="text-sm text-muted-foreground">{item.role} / {item.company}</div>
                        </div>
                      </div>
                      
                      <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-full text-green-600 dark:text-green-400 text-sm font-semibold">
                        <TrendUp className="w-4 h-4" weight="bold" />
                        {item.metric}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ========================================
          料金
      ======================================== */}
      <section className="py-24 sm:py-32 px-4 relative">
        <GridPattern />
        
        <motion.div 
          className="max-w-4xl mx-auto relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              シンプルな<GradientText>料金</GradientText>
            </h2>
            <p className="text-muted-foreground">複雑なプランはありません。必要な機能だけ。</p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
            variants={staggerContainer}
          >
            {/* 無料プラン */}
            <motion.div variants={fadeInUp}>
              <TiltCard tiltAmount={5}>
                <div className="h-full bg-background rounded-2xl p-7 sm:p-8 border border-border/50 shadow-xl">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold mb-2">無料プラン</h3>
                    <p className="text-muted-foreground text-sm">個人で始めるなら</p>
                  </div>
                  <div className="mb-8">
                    <span className="text-5xl font-black">¥0</span>
                    <span className="text-muted-foreground">/月</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {["日報入力（無制限）", "個人ダッシュボード", "週次レポート"].map((text) => (
                      <li key={text} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center">
                          <Check className="w-3 h-3 text-green-500" weight="bold" />
                        </div>
                        <span className="text-sm">{text}</span>
                      </li>
                    ))}
                  </ul>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button 
                      variant="outline"
                      className="w-full h-12 font-semibold rounded-xl"
                      onClick={handleCTA}
                    >
                      無料で始める
                    </Button>
                  </motion.div>
                </div>
              </TiltCard>
            </motion.div>

            {/* 有料プラン */}
            <motion.div variants={fadeInUp}>
              <TiltCard tiltAmount={5}>
                <div className="relative h-full">
                  {/* グロー効果 */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary to-violet-600 rounded-3xl blur opacity-25" />
                  
                  <div className="relative h-full bg-gradient-to-br from-primary to-violet-600 text-white rounded-2xl p-7 sm:p-8 shadow-2xl overflow-hidden">
                    {/* 装飾 */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                    
                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold">
                      おすすめ
                    </div>
                    
                    <div className="relative">
                      <div className="mb-6">
                        <h3 className="text-xl font-bold mb-2">チームプラン</h3>
                        <p className="text-white/70 text-sm">チームで使うなら</p>
                      </div>
                      <div className="mb-8">
                        <span className="text-5xl font-black">¥980</span>
                        <span className="text-white/70">/月/ユーザー</span>
                      </div>
                      <ul className="space-y-4 mb-8">
                        {[
                          "無料プランの全機能",
                          "チーム管理・共有",
                          "リアルタイムダッシュボード",
                          "目標設定・達成率管理",
                          "詳細分析レポート",
                          "メールサポート"
                        ].map((text) => (
                          <li key={text} className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" weight="bold" />
                            </div>
                            <span className="text-sm">{text}</span>
                          </li>
                        ))}
                      </ul>
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button 
                          variant="outline"
                          className="w-full h-12 font-bold rounded-xl bg-white text-primary hover:bg-white/90"
                          onClick={handleCTA}
                        >
                          14日間無料で試す
                        </Button>
                      </motion.div>
                      <p className="text-center text-xs mt-4 text-white/60">
                        クレジットカード不要
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ========================================
          FAQ
      ======================================== */}
      <section className="py-24 sm:py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-muted/50 to-muted/30" />
        
        <motion.div 
          className="max-w-2xl mx-auto relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">よくある質問</h2>
          </motion.div>

          <motion.div className="space-y-4" variants={staggerContainer}>
            {faqItems.map((item, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                className="bg-background rounded-2xl border border-border/50 shadow-lg overflow-hidden"
              >
                <button
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold">{item.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <CaretDown className="w-5 h-5 shrink-0 text-muted-foreground" weight="bold" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-6 pb-6 text-muted-foreground">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ========================================
          最終CTA
      ======================================== */}
      <section className="py-28 sm:py-36 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-violet-600 to-primary" />
        
        {/* 装飾 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"
            animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl"
            animate={{ x: [0, -40, 0], y: [0, 40, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <motion.div 
          className="max-w-3xl mx-auto text-center relative text-white"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-black mb-8 leading-tight"
          >
            営業の数字管理、
            <br />
            今日から変えませんか？
          </motion.h2>
          
          <motion.p 
            variants={fadeInUp}
            className="text-xl opacity-90 mb-12"
          >
            3分で登録完了。すぐに使い始められます。
          </motion.p>

          <motion.div variants={fadeInUp}>
            <motion.div 
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <Button 
                size="lg" 
                onClick={handleCTA}
                className="h-16 px-14 text-xl font-bold rounded-full bg-white text-primary hover:bg-white/95 shadow-2xl group"
              >
                無料で始める
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" weight="bold" />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div 
            variants={fadeInUp}
            className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm opacity-80"
          >
            {[
              "クレジットカード不要",
              "14日間無料トライアル",
              "いつでも解約可能"
            ].map((text) => (
              <span key={text} className="flex items-center gap-2">
                <Check className="w-4 h-4" weight="bold" />
                {text}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ========================================
          フッター
      ======================================== */}
      <footer className="py-16 px-4 border-t bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
                  <ChartLineUp className="w-5 h-5 text-white" weight="bold" />
                </div>
              </div>
              <span className="font-bold text-xl tracking-tight">Sales Manager</span>
            </div>
            <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              {["利用規約", "プライバシーポリシー", "特定商取引法に基づく表記", "お問い合わせ"].map((text) => (
                <a key={text} href="#" className="hover:text-foreground transition-colors">
                  {text}
                </a>
              ))}
            </div>
          </div>
          <div className="text-center mt-10 text-sm text-muted-foreground">
            © 2026 Sales Manager. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
