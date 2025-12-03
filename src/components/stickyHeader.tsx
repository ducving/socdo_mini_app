import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface StickyHeaderProps {
  title: string;
  onBack?: () => void;
}

export default function StickyHeader({ title, onBack }: StickyHeaderProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="sticky top-0 z-20 bg-white flex items-center px-4 pt-9 pb-4 border-b border-gray-200">
      <button
        onClick={handleBack}
        className="text-gray-600 hover:text-black transition-colors mr-3"
        aria-label="Quay lại"
      >
        <ArrowLeft size={24} />
      </button>

      <h2 className="text-xl" style={{ fontWeight: 550 }}>
        {title}
      </h2>
    </div>
  );
}
