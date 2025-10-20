import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tenant } from './entities/tenant.entity';
import { TenantDomain } from './entities/tenant-domain.entity';
import { TenantSetting } from './entities/tenant-setting.entity';
import { Workspace } from './entities/workspace.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tenant, TenantDomain, TenantSetting, Workspace])],
  exports: [TypeOrmModule],
})
export class TenancyModule {}
