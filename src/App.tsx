import React, { useEffect } from "react";
import AboutPage, { metadata as aboutMetadata } from "@/app/about/page";
import CandidateProfilePage, {
  metadata as candidateProfileMetadata,
} from "@/app/candidates/[slug]/page";
import FactPage, {
  metadata as factMetadata,
} from "@/app/candidates/[slug]/facts/[factId]/page";
import CandidatesPage, {
  metadata as candidatesMetadata,
} from "@/app/candidates/page";
import CorrectionReceivedPage, {
  metadata as correctionReceivedMetadata,
} from "@/app/corrections/[ticket]/page";
import CorrectionsPage, {
  metadata as correctionsMetadata,
} from "@/app/corrections/page";
import ErrorPage from "@/app/error";
import FundingPage, { metadata as fundingMetadata } from "@/app/funding/page";
import RootLayout from "@/app/layout";
import MenuPage, { metadata as menuMetadata } from "@/app/menu/page";
import NotFound, { metadata as notFoundMetadata } from "@/app/not-found";
import HomePage, { metadata as homeMetadata } from "@/app/page";
import PollingUnitPage, {
  metadata as pollingUnitMetadata,
} from "@/app/polling-unit/page";
import PrivacyPage, { metadata as privacyMetadata } from "@/app/privacy/page";
import {
  NavigationProvider,
  updateDocumentMetadata,
  usePathname,
} from "@/lib/navigation";
import type { PageMetadata } from "@/lib/types";

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return <ErrorPage reset={this.handleReset} />;
    }
    return this.props.children;
  }
}

interface MatchedRoute {
  element: React.ReactNode;
  metadata: PageMetadata;
}

function matchRoute(pathname: string): MatchedRoute {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  if (clean === "/") {
    return { element: <HomePage />, metadata: homeMetadata };
  }
  if (clean === "/candidates") {
    return { element: <CandidatesPage />, metadata: candidatesMetadata };
  }

  const factMatch = clean.match(/^\/candidates\/([^/]+)\/facts\/([^/]+)$/);
  if (factMatch) {
    return {
      element: (
        <FactPage
          slug={decodeURIComponent(factMatch[1])}
          factId={decodeURIComponent(factMatch[2])}
        />
      ),
      metadata: factMetadata,
    };
  }

  const candidateMatch = clean.match(/^\/candidates\/([^/]+)$/);
  if (candidateMatch) {
    return {
      element: (
        <CandidateProfilePage slug={decodeURIComponent(candidateMatch[1])} />
      ),
      metadata: candidateProfileMetadata,
    };
  }

  if (clean === "/polling-unit") {
    return { element: <PollingUnitPage />, metadata: pollingUnitMetadata };
  }
  if (clean === "/corrections") {
    return { element: <CorrectionsPage />, metadata: correctionsMetadata };
  }

  const ticketMatch = clean.match(/^\/corrections\/([^/]+)$/);
  if (ticketMatch) {
    return {
      element: (
        <CorrectionReceivedPage ticket={decodeURIComponent(ticketMatch[1])} />
      ),
      metadata: correctionReceivedMetadata,
    };
  }

  if (clean === "/about") {
    return { element: <AboutPage />, metadata: aboutMetadata };
  }
  if (clean === "/funding") {
    return { element: <FundingPage />, metadata: fundingMetadata };
  }
  if (clean === "/privacy") {
    return { element: <PrivacyPage />, metadata: privacyMetadata };
  }
  if (clean === "/menu") {
    return { element: <MenuPage />, metadata: menuMetadata };
  }

  return { element: <NotFound />, metadata: notFoundMetadata };
}

function AppRouterView() {
  const pathname = usePathname();
  const matched = matchRoute(pathname);

  useEffect(() => {
    updateDocumentMetadata(matched.metadata);
  }, [matched.metadata]);

  return (
    <RootLayout>
      <AppErrorBoundary>{matched.element}</AppErrorBoundary>
    </RootLayout>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppRouterView />
    </NavigationProvider>
  );
}
