import { ArrowLeft } from "@phosphor-icons/react";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <a 
          href="/" 
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8"
        >
          <ArrowLeft size={20} />
          トップに戻る
        </a>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-8">プライバシーポリシー</h1>
        
        <div className="prose prose-gray max-w-none space-y-6">
          <p className="text-gray-600">最終更新日: 2026年2月3日</p>
          
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">1. はじめに</h2>
            <p className="text-gray-700 leading-relaxed">
              株式会社Elefant（以下「当社」）は、営業管理サービス「Sales Management」（以下「本サービス」）において、ユーザーの個人情報の保護を重要な責務と考え、以下のプライバシーポリシーに基づき、適切な取り扱いと保護に努めます。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">2. 収集する情報</h2>
            <p className="text-gray-700 leading-relaxed">当社は、以下の情報を収集することがあります：</p>
            <ul className="list-disc pl-6 mt-2 space-y-2 text-gray-700">
              <li>氏名、メールアドレス、会社名等の登録情報</li>
              <li>本サービスの利用履歴、ログ情報</li>
              <li>お問い合わせ内容</li>
              <li>Cookie等を用いて収集される情報</li>
              <li>決済に関する情報（クレジットカード情報は決済代行会社が管理）</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">3. 情報の利用目的</h2>
            <p className="text-gray-700 leading-relaxed">収集した情報は、以下の目的で利用します：</p>
            <ul className="list-disc pl-6 mt-2 space-y-2 text-gray-700">
              <li>本サービスの提供、運営、維持</li>
              <li>ユーザーサポート</li>
              <li>サービスの改善、新機能の開発</li>
              <li>利用状況の分析</li>
              <li>重要なお知らせの送信</li>
              <li>不正利用の防止</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">4. 情報の共有</h2>
            <p className="text-gray-700 leading-relaxed">
              当社は、以下の場合を除き、ユーザーの個人情報を第三者に提供することはありません：
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2 text-gray-700">
              <li>ユーザーの同意がある場合</li>
              <li>法令に基づく場合</li>
              <li>人の生命、身体または財産の保護のために必要がある場合</li>
              <li>業務委託先に必要な範囲で提供する場合（適切な管理の下）</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">5. データセキュリティ</h2>
            <p className="text-gray-700 leading-relaxed">
              当社は、ユーザーの情報を保護するために、適切な技術的・組織的なセキュリティ対策を講じています。これには、SSL/TLSによる通信の暗号化、アクセス制御、定期的なセキュリティ監査が含まれます。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">6. Cookieの使用</h2>
            <p className="text-gray-700 leading-relaxed">
              本サービスでは、ユーザー体験の向上、利用状況の分析のためにCookieを使用しています。ブラウザの設定によりCookieを無効にすることも可能ですが、一部の機能が制限される場合があります。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">7. 第三者サービス</h2>
            <p className="text-gray-700 leading-relaxed">
              本サービスでは、以下の第三者サービスを利用しています：
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2 text-gray-700">
              <li>Supabase（データベース、認証）</li>
              <li>Stripe（決済処理）</li>
              <li>Vercel（ホスティング）</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-2">
              これらのサービスには、それぞれのプライバシーポリシーが適用されます。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">8. ユーザーの権利</h2>
            <p className="text-gray-700 leading-relaxed">
              ユーザーは、当社に対して、自己の個人情報の開示、訂正、削除を請求することができます。ご希望の場合は、下記のお問い合わせ先までご連絡ください。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">9. 子どものプライバシー</h2>
            <p className="text-gray-700 leading-relaxed">
              本サービスは、16歳未満の方を対象としていません。16歳未満の方の個人情報を意図的に収集することはありません。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">10. プライバシーポリシーの変更</h2>
            <p className="text-gray-700 leading-relaxed">
              当社は、必要に応じて本プライバシーポリシーを変更することがあります。重要な変更がある場合は、本サービス上でお知らせします。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">11. お問い合わせ</h2>
            <p className="text-gray-700 leading-relaxed">
              本プライバシーポリシーに関するお問い合わせは、下記までご連絡ください。
            </p>
          </section>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              株式会社Elefant<br />
              お問い合わせ: support@elefant.co.jp
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
