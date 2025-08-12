import React from 'react';
import styles from './TagCategoryCard.module.scss';
import {ITagCategory} from "../../interfaces/interfaces";

type Props = {
    category: ITagCategory;
    onEdit: () => void;
    onDelete: () => void;
};

export default function TagCategoryCard({ category, onEdit, onDelete }: Props) {
    const created = category.createdAt ? new Date(category.createdAt).toLocaleString() : '-';
    const updated = (category as any).lastUpdatedAt ? new Date((category as any).lastUpdatedAt).toLocaleString() : '-';
    return (
        <div className={styles.card}>
            <div className={styles.titleRow}>
                <h3>{category.name}</h3>
                <div className={styles.status}>{category.status ?? 'UNKNOWN'}</div>
            </div>

            <div className={styles.meta}>
                <div><strong>Group:</strong> {category.group?.label ?? category.group ?? '-'}</div>
                <div><strong>Precision:</strong> {category.precisionType ?? '-'}</div>
                <div><strong>Created:</strong> {created}</div>
                <div><strong>Updated:</strong> {updated}</div>
            </div>

            <div className={styles.actions}>
                <button className={styles.editBtn} onClick={onEdit}>Edit</button>
                <button className={styles.delBtn} onClick={onDelete}>Delete</button>
            </div>
        </div>
    );
}
