import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageTransition } from '../components/layout/PageTransition';

const POLICIES: Record<
  string,
  { title: string; subtitle: string; points: string[] }
> = {
  authenticity: {
    title: 'Chứng nhận chính hãng Thụy Sĩ',
    subtitle: 'Swiss Certified Authenticity',
    points: [
      '100% đồng hồ tại Chronos Watches được nhập khẩu chính ngạch hoặc tuyển chọn trực tiếp từ các đại lý ủy quyền toàn cầu.',
      'Mỗi sản phẩm đều trải qua quy trình kiểm định 18 bước bằng thiết bị đo biên độ Witschi ChronoMaster và kính hiển vi chuyên dụng.',
      'Hoàn tiền 200% giá trị đơn hàng nếu phát hiện bất kỳ sai lệch nào về nguồn gốc hoặc bộ máy.',
    ],
  },
  warranty: {
    title: 'Chính sách bảo hành quốc tế 5 năm',
    subtitle: '5-Year International Warranty',
    points: [
      'Bảo hành bộ máy cơ khí lên tới 5 năm kể từ ngày bàn giao, song hành cùng thẻ bảo hành quốc tế chính hãng.',
      'Miễn phí kiểm tra độ kín nước, khử từ trường và cân chỉnh sai số định kỳ mỗi 12 tháng tại Chronos Atelier.',
      'Hỗ trợ thay thế linh kiện chính hãng nhập trực tiếp từ Geneva và Neuchâtel.',
    ],
  },
  delivery: {
    title: 'Giao hàng bảo mật & Bảo hiểm 100%',
    subtitle: 'Insured Concierge Delivery',
    points: [
      'Miễn phí hoàn toàn phí vận chuyển và bảo hiểm toàn phần cho mọi đơn hàng trên toàn quốc.',
      'Tại TP. Hồ Chí Minh và Hà Nội, chuyên viên của Chronos trực tiếp bàn giao sản phẩm và hỗ trợ điều chỉnh dây đeo vừa vặn tận nơi.',
      'Đóng gói niêm phong chống sốc chuẩn bảo mật và theo dõi hành trình thời gian thực.',
    ],
  },
  returns: {
    title: 'Chính sách đổi trả & Thu đổi nâng cấp',
    subtitle: 'Returns & Collector Upgrade Program',
    points: [
      'Hỗ trợ đổi mới trong vòng 7 ngày nếu sản phẩm còn nguyên tem niêm phong, chưa qua sử dụng và đầy đủ hộp sổ.',
      'Đặc quyền thu đổi nâng cấp (Trade-in) với tỷ lệ khấu trừ ưu đãi dành riêng cho thành viên Chronos Privé.',
      'Đội ngũ thẩm định viên luôn sẵn sàng định giá minh bạch trong vòng 30 phút tại salon.',
    ],
  },
};

export function PolicyPage() {
  const { type } = useParams<{ type: string }>();
  const policy = POLICIES[type || 'authenticity'] || POLICIES.authenticity;

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#66635E] hover:text-[#171717] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Quay lại trang chủ</span>
        </Link>

        <div className="border border-[#E5E2DC] bg-[#F7F6F2] p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-2.5 text-[#A68A5B]">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[11px] uppercase tracking-[0.24em] font-medium">
              {policy.subtitle}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#171717]">
            {policy.title}
          </h1>

          <ul className="space-y-4 pt-4 border-t border-[#E5E2DC]">
            {policy.points.map((pt, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[#222222] leading-relaxed">
                <span className="w-5 h-5 border border-[#A68A5B] text-[#A68A5B] text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="pt-6 border-t border-[#E5E2DC]">
            <Link
              to="/collections"
              className="inline-block px-7 py-3.5 bg-[#171717] text-[#F7F6F2] text-xs uppercase tracking-[0.18em] hover:bg-[#A68A5B] transition-colors"
            >
              Khám phá bộ sưu tập
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
