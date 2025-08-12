import React, { useState, useEffect } from 'react';
import styles from './TagCategoryForm.module.scss';
import { v4 as uuidv4 } from 'uuid';
import {EPrecisionType, ETagCategoryStatus, ITagCategory} from "../../interfaces/interfaces";

type Props = {
    initialData?: ITagCategory;
    onSubmit: (payload: Partial<ITagCategory>) => void;
    onCancel: () => void;
};

export default function TagCategoryForm({ initialData, onSubmit, onCancel }: Props) {
    const [name, setName] = useState(initialData?.name ?? '');
    const [groupLabel, setGroupLabel] = useState(initialData?.group?.label ?? '');
    const [precisionType, setPrecisionType] = useState<EPrecisionType>(
        initialData?.precisionType ?? EPrecisionType.LONG
    );
    const [status, setStatus] = useState<ETagCategoryStatus>(
        initialData?.status ?? ETagCategoryStatus.ACTIVE
    );

    const [metadataJson, setMetadataJson] = useState(
        () => JSON.stringify(initialData?.metadataConfig ?? [], null, 2)
    );
    const [subCategoriesJson, setSubCategoriesJson] = useState(
        () => JSON.stringify(initialData?.subCategories ?? {}, null, 2)
    );

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setName(initialData?.name ?? '');
        setGroupLabel(initialData?.group?.label ?? '');
        setPrecisionType(initialData?.precisionType ?? EPrecisionType.LONG);
        setStatus(initialData?.status ?? ETagCategoryStatus.ACTIVE);
        setMetadataJson(JSON.stringify(initialData?.metadataConfig ?? [], null, 2));
        setSubCategoriesJson(JSON.stringify(initialData?.subCategories ?? {}, null, 2));
    }, [initialData]);

    const handleSubmit = () => {
        setError(null);

        if (!name.trim()) {
            setError('Name is required');
            return;
        }

        let metadataParsed;
        let subCatsParsed;
        try {
            metadataParsed = JSON.parse(metadataJson || '[]');
        } catch {
            setError('Invalid JSON in metadata config');
            return;
        }
        try {
            subCatsParsed = JSON.parse(subCategoriesJson || '{}');
        } catch {
            setError('Invalid JSON in subCategories');
            return;
        }

        const payload: Partial<ITagCategory> = {
            id: initialData?.id ?? uuidv4(),
            gameId: initialData?.gameId ?? '', // Or set a default
            name: name.trim(),
            group: { label: groupLabel.trim(), value: groupLabel.trim() },
            precisionType,
            status,
            metadataConfig: metadataParsed,
            subCategories: subCatsParsed,
            isParentTag: initialData?.isParentTag ?? false,
            isReplay: initialData?.isReplay ?? false,
            nameStructure: initialData?.nameStructure ?? [],
            ...(initialData ? { ...initialData } : {}),
        };

        onSubmit(payload);
    };

    const fillExampleMetadata = () => {
        const ex = [
            { component: 'input', key: 'eventId', label: 'Event Id', readOnly: true, type: 'text' },
            { component: 'input', key: 'over', label: 'Over', required: true, type: 'text' }
        ];
        setMetadataJson(JSON.stringify(ex, null, 2));
    };

    return (
        <div className={styles.formCard}>
            <div className={styles.header}>
                <h2>{initialData ? 'Edit Category' : 'Create Category'}</h2>
            </div>

            <div className={styles.row}>
                <label>Name *</label>
                <input value={name} onChange={e => setName(e.target.value)} />
            </div>

            <div className={styles.row}>
                <label>Group</label>
                <input value={groupLabel} onChange={e => setGroupLabel(e.target.value)} placeholder="e.g. ball" />
            </div>

            <div className={styles.rowInline}>
                <div>
                    <label>Precision</label>
                    <select value={precisionType} onChange={e => setPrecisionType(e.target.value as EPrecisionType)}>
                        <option value={EPrecisionType.LONG}>LONG</option>
                        <option value={EPrecisionType.SHORT}>SHORT</option>
                    </select>
                </div>
                <div>
                    <label>Status</label>
                    <select value={status} onChange={e => setStatus(e.target.value as ETagCategoryStatus)}>
                        <option value={ETagCategoryStatus.ACTIVE}>ACTIVE</option>
                        <option value={ETagCategoryStatus.INACTIVE}>INACTIVE</option>
                    </select>
                </div>
            </div>

            <div className={styles.row}>
                <label>Metadata Config (JSON)</label>
                <textarea rows={8} value={metadataJson} onChange={e => setMetadataJson(e.target.value)} />
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                    <button className={styles.smallBtn} onClick={fillExampleMetadata}>Fill example</button>
                    <div className={styles.hint}>Edit metadataConfig as JSON (array of field config objects)</div>
                </div>
            </div>

            <div className={styles.row}>
                <label>SubCategories (JSON)</label>
                <textarea rows={6} value={subCategoriesJson} onChange={e => setSubCategoriesJson(e.target.value)} />
                <div className={styles.hint}>
                    subCategories is an object: {"{ \"key\": { label, config: [...] } }"}
                </div>
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <div className={styles.actions}>
                <button className={styles.primary} onClick={handleSubmit}>
                    {initialData ? 'Save changes' : 'Create'}
                </button>
                <button className={styles.secondary} onClick={onCancel}>Cancel</button>
            </div>
        </div>
    );
}
