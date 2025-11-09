import { useSortable } from "@dnd-kit/sortable";
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from "lucide-react";

interface SortableProps {
  id: string;
  children: React.ReactNode;
  title: string;
}

const Sortable = ({ id, children, title }: SortableProps) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="w-full my-2 border border-[#30374b] rounded-md"
    >
      <div
        className="flex mb-1 rounded-tl-sm rounded-tr-sm"
        style={{
          background: 'linear-gradient(90deg, #30374b 50%, rgba(48, 55, 75, 0) 100%), linear-gradient(0deg, #495067, #495067)'
        }}
      >
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab p-1 flex items-center"
        >
          <GripVertical size={16} color="gray" />
        </div>
        <div className="flex flex-grow justify-center items-center text-white font-medium text-sm">
          {title}
        </div>
      </div>

      <div className="pt-1 p-2 flex-grow">
        {children}
      </div>
    </div>
  );
};

export default Sortable;