'use client';

import React from 'react';
import styles from './InviteModal.module.css';

interface InviteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InviteModal({ isOpen, onClose }: InviteModalProps) {
  if (!isOpen) return null;

  return (
    <div className={styles.page}>

      {/* Top-left corner polygons */}
      <div className={styles.polyTL1} />
      <div className={styles.polyTL2} />

      {/* Bottom-right corner polygons */}
      <div className={styles.polyBR1} />
      <div className={styles.polyBR2} />

      {/* Close ×  button */}
      <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" y1="4" x2="24" y2="24" />
          <line x1="24" y1="4" x2="4" y2="24" />
        </svg>
      </button>

      {/* Title */}
      <h1 className={styles.title}>Invite To Project</h1>

      {/* Fields */}
      <div className={styles.content}>

        {/* Project Name */}
        <div className={styles.fieldWrap}>
          <span className={styles.fieldLabel}>Project Name</span>
          <input
            type="text"
            className={styles.textInput}
            placeholder="Enter Project title"
          />
        </div>

        {/* Invite Message */}
        <div className={styles.fieldWrap}>
          <span className={styles.fieldLabel}>Invite Message</span>
          <textarea
            className={styles.textareaInput}
            placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac urna posuere nam volutpat justo feugiat. Dolor quis dictum risus, aliquam accumsan, justo, egestas."
          />
        </div>

      </div>

      {/* Send button */}
      <button className={styles.sendBtn} type="button">
        <span className={styles.sendLabel}>Send</span>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#ffffff">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
        </svg>
      </button>

    </div>
  );
}
