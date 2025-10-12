'use client';

import { useMemo } from 'react';
import type { NodeProfile, UserAccount } from '@/data/mockData';
import { DashboardLayout } from './DashboardLayout';
import { NodeOverview } from './NodeOverview';
import { ConductManual } from './ConductManual';
import { NewsFeed } from './NewsFeed';
import { ProposalsList } from './ProposalsList';
import { MembersList } from './MembersList';
import { SidebarNavigation } from './SidebarNavigation';

export interface NodeDashboardProps {
  node: NodeProfile;
  user: UserAccount;
}

export function NodeDashboard({ node, user }: NodeDashboardProps) {
  const sortedNews = useMemo(
    () => [...node.news].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()),
    [node.news]
  );

  return (
    <DashboardLayout
      node={node}
      user={user}
      sidebar={<SidebarNavigation />}
      content={
        <>
          <NodeOverview node={node} />
          <NewsFeed news={sortedNews} />
          <ConductManual sections={node.conductManual} />
          <ProposalsList proposals={node.proposals} />
          <MembersList members={node.members} />
        </>
      }
    />
  );
}
