import { HiOutlineInbox } from 'react-icons/hi';

export default function EmptyState({ message = 'No records found', icon: Icon = HiOutlineInbox }) {
  return (
    <div className="empty-state">
      <Icon size={64} />
      <p>{message}</p>
    </div>
  );
}
