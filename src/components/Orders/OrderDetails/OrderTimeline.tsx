import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useOrder} from '../../../context/OrderContext';
import {OrderStatus} from '../../../types/order';
import {OrderDetailsStyles} from './OrderDetails';
import Colors from '../../../styles/Colors';

const OrderTimeline = () => {
  const order = useOrder();
  if (!order) return null;

  // Dynamically assign statusLabel and statusDate
  let statusLabel = '';
  let statusDate = '';
  let statusColour = '';

  switch (order.status) {
    case OrderStatus.Delivered:
      statusLabel = 'Delivered';
      statusDate = order.deliveredAt ?? '';
      statusColour = Colors.confirmed; // Green
      break;
    case OrderStatus.InProgress:
      statusLabel = 'In Progress';
      statusDate = '';
      statusColour = Colors.pending; // Yellow
      break;
    case OrderStatus.Cancelled:
      statusLabel = 'Cancelled';
      statusDate = order.cancelledAt ?? '';
      statusColour = Colors.cancelled; // Red
      break;
    default:
      statusLabel = '';
      statusDate = '';
  }

  return (
    <View style={OrderDetailsStyles.timelineContainer}>
      <TimelineItem label="Ordered" date={order.orderedAt} isFirst />
      {statusLabel !== '' && (
        <TimelineItem
          label={statusLabel}
          date={statusDate}
          colour={statusColour}
        />
      )}
    </View>
  );
};

type TimelineItemProps = {
  label: string;
  date: string;
  isFirst?: boolean;
  colour?: string;
};

const TimelineItem = ({
  label,
  date,
  isFirst = false,
  colour = '#4CD964',
}: TimelineItemProps) => {
  return (
    <View style={OrderDetailsStyles.timelineRow}>
      <View style={OrderDetailsStyles.dotColumn}>
        <View style={[OrderDetailsStyles.dot, {backgroundColor: colour}]} />
        {isFirst && <View style={OrderDetailsStyles.line} />}
      </View>
      <View style={OrderDetailsStyles.textColumn}>
        <Text style={OrderDetailsStyles.timelineText}>{label}</Text>
        <Text style={OrderDetailsStyles.timelineDate}>{date}</Text>
      </View>
    </View>
  );
};

export default OrderTimeline;
