import { Entity, Column, Index, OneToMany } from 'typeorm';
import { TenantDomain } from './tenant-domain.entity';
import { TenantSetting } from './tenant-setting.entity';
import { Workspace } from './workspace.entity';
import { BaseEntity } from '@/common/entities/base.entity';

export enum TenantStatus { ACTIVE = 'ACTIVE', SUSPENDED = 'SUSPENDED' }

@Entity('tenant')
@Index(['slug'], { unique: true })
export class Tenant extends BaseEntity {
  @Column({ type: 'varchar', length: 160 }) name!: string;

  @Column({ type: 'varchar', length: 120 }) slug!: string;

  @Column({ type: 'varchar', length: 40, default: process.env.API_DEFAULT_REGION || 'ap-south-1' })
  region!: string;

  @Column({ type: 'jsonb', nullable: true }) branding?: Record<string, any> | null;

  @Column({ type: 'enum', enum: TenantStatus, default: TenantStatus.ACTIVE })
  status!: TenantStatus;

  @OneToMany(() => TenantDomain, (d) => d.tenant) domains!: TenantDomain[];
  @OneToMany(() => TenantSetting, (s) => s.tenant) settings!: TenantSetting[];
  @OneToMany(() => Workspace, (w) => w.tenant) workspaces!: Workspace[];
}
