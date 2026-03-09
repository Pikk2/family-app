export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="text-center text-white px-6">
        <h1 className="text-5xl font-bold mb-4">안녕하세요!</h1>
        <p className="text-xl opacity-90">우리 가족 앱에 오신 것을 환영합니다</p>
        <div className="mt-8 p-6 bg-white/20 backdrop-blur-sm rounded-2xl">
          <p className="text-lg">첫 번째 가족 앱이 작동하고 있어요!</p>
        </div>
      </div>
    </div>
  );
}
