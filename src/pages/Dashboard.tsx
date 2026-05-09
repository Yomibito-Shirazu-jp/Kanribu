export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="w-64 bg-white border-r p-6">
        <h1 className="text-xl font-bold mb-8">kanribu-ai</h1>
        <div className="space-y-4">
          <div className="font-semibold text-blue-600 cursor-pointer">📊 全体</div>
          <div className="text-gray-500 cursor-pointer">🔍 質問する</div>
          <div className="text-gray-500 cursor-pointer">📜 操作履歴</div>
        </div>
        <div className="mt-12 text-sm font-semibold text-gray-500">+ Excel を追加</div>
      </div>
      <div className="flex-1 p-8">
        <h2 className="text-2xl font-bold mb-6">あなたの会社の今</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-sm text-gray-500 mb-1">今月の売上</h3>
            <p className="text-3xl font-bold tracking-tight">1,200,000</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-sm text-gray-500 mb-1">先月比</h3>
            <p className="text-3xl font-bold text-green-600">+8%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
