'use client'
import { OrderType } from '@/types/order-type';
import DescendingComparator from '@/components/table/descending-comparator';

export default function GetComparator<Key extends keyof any>(
    order: OrderType,
    orderBy: Key,
): (
    a: { [key in Key]: number | string },
    b: { [key in Key]: number | string },
) => number {
    return order === 'desc'
        ? (a, b) => DescendingComparator(a, b, orderBy)
        : (a, b) => -DescendingComparator(a, b, orderBy);
}