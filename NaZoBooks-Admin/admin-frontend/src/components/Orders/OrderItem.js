import React, { useState } from 'react';
import './OrderItem.css';

const OrderItem = ({ order, onStatusUpdate }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  
  const statusOptions = ['Pending', 'On the way', 'Delivered', 'Cancelled'];
  
  const handleStatusChange = async (newStatus) => {
    setIsUpdating(true);
    try {
      await onStatusUpdate(order._id, newStatus);
    } catch (error) {
      console.error('Failed to update status:', error);
    }
    setIsUpdating(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <tr className="order-item">
      <td>#{order._id.slice(-6)}</td>
      <td>
        <div>
          <div>{order.user?.name}</div>
          <div className="email">{order.user?.email}</div>
        </div>
      </td>
      <td>{formatDate(order.createdAt)}</td>
      <td>
        {order.items.map(item => (
          <div key={item._id} className="order-item-detail">
            {item.quantity} x {item.book?.name}
          </div>
        ))}
      </td>
      <td>${order.totalAmount}</td>
      <td>
        <span className={`status status-${order.status.toLowerCase().replace(' ', '-')}`}>
          {order.status}
        </span>
      </td>
      <td>
        <span className={`status status-${order.paymentStatus.toLowerCase()}`}>
          {order.paymentStatus}
        </span>
      </td>
      <td>
        <div className="status-actions">
          <select 
            value={order.status} 
            onChange={(e) => handleStatusChange(e.target.value)}
            disabled={isUpdating}
            className="status-select"
          >
            {statusOptions.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      </td>
    </tr>
  );
};

export default OrderItem;