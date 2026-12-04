import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex items-center justify-center bg-graphite text-warm-ivory px-6">
      <div className="text-center">
        <p className="font-mono text-label-sm text-dark-primary mb-3">404 // NOT FOUND</p>
        <h1 className="font-display font-bold text-display-md-mobile md:text-display-md uppercase mb-4">Không tìm thấy trang</h1>
        <p className="font-body text-body-md text-dark-on-surface-variant mb-6">Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển.</p>
        <Link href="/" className="btn-gear-solid inline-flex items-center gap-2 px-6 py-3 bg-light-primary text-light-on-primary font-label text-label-lg rounded-sm">
          <span>Về trang chủ</span>
        </Link>
      </div>
    </main>
  );
}
