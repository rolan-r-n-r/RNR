import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { m, AnimatePresence } from 'framer-motion';
import { Container, RegisterRow, SectionHeading } from '../components/layout/primitives';
import SEO from '../components/SEO';
import { IssuerLogo } from '../components/IssuerLogo';
import CertificateViewerModal from '../components/CertificateViewerModal';
import { ExternalSVG, ArrowRightSVG } from '../components/icons';
import {
  CERTIFICATE_CATEGORIES,
  certificatesData,
  isSafeVerificationUrl,
  type Certificate,
  type CertificateCategory,
} from '../data/certificates';
import { SITE_URL } from '../utils/site';
import { ROUTES } from '../utils/routes';
import {
  PageWrapper,
  HeroRow,
  HeroLeft,
  PageLabel,
  PageTitle,
  PageSubtitle,
  HeroRight,
  HeroStatsRow,
  StatBlock,
  StatNumber,
  StatLabel,
  StatSeparator,
  FilterBar,
  FilterTab,
  FilterCount,
  CertGrid,
  CertCard,
  CertPreviewButton,
  CertBody,
  CertTopMeta,
  CertTypeTag,
  CertMetaRight,
  IssuerRow,
  IssuerBadge,
  IssuerText,
  IssuerTitle,
  IssuerSub,
  CertTitle,
  CertDescription,
  TopicLine,
  CertActions,
  ViewCertButton,
  VerifyLink,
} from './certifications/styled';

const CERTIFICATIONS_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Certifications & Learning — Rolan Lobo',
  description:
    'Selected job simulations, course completions, and learning credentials across software engineering, cybersecurity, cloud computing, and artificial intelligence.',
  url: `${SITE_URL}${ROUTES.CERTIFICATIONS}`,
  author: { '@id': `${SITE_URL}/#person` },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: certificatesData.length,
    itemListElement: certificatesData.map((cert, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${cert.issuer} — ${cert.title}`,
    })),
  },
});

const Certifications: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory>('All');
  const [activeCertificate, setActiveCertificate] = useState<Certificate | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<CertificateCategory, number> = {
      All: certificatesData.length,
      'Software & Cloud': 0,
      Cybersecurity: 0,
      'AI & ML': 0,
      'Data & Forensics': 0,
    };
    for (const cert of certificatesData) {
      counts[cert.category] += 1;
    }
    return counts;
  }, []);

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'All') return certificatesData;
    return certificatesData.filter(cert => cert.category === selectedCategory);
  }, [selectedCategory]);

  const issuerCount = useMemo(
    () => new Set(certificatesData.map(cert => cert.issuerKey)).size,
    []
  );

  const domainCount = CERTIFICATE_CATEGORIES.length - 1;

  return (
    <>
      <SEO
        title="Certifications & Learning — Rolan Lobo"
        description="Practical job simulations, coursework, and technical credentials across software engineering, cybersecurity, cloud computing, and AI."
        keywords="Rolan Lobo certifications, JPMorgan Software Engineering simulation, TCS Cybersecurity simulation, AWS Solutions Architecture, Anthropic AI Fluency, IBM SkillsBuild LLM, Educative Machine Learning, Deloitte Data Analytics"
        url={`${SITE_URL}${ROUTES.CERTIFICATIONS}`}
      />

      <Helmet>
        <script type="application/ld+json">{CERTIFICATIONS_LD}</script>
      </Helmet>

      <PageWrapper>
        <Container>
          <RegisterRow
            $compact
            $compactMobile
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span>05 / CREDENTIALS</span>
            <span>CERTIFICATIONS &amp; LEARNING</span>
            <span>{certificatesData.length} SELECTED · {issuerCount} ISSUERS</span>
          </RegisterRow>

          <HeroRow>
            <HeroLeft
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42 }}
            >
              <PageLabel>Credentials // Learning</PageLabel>
              <PageTitle>Certifications &amp; Learning</PageTitle>
              <PageSubtitle>
                Continuous learning, practical exploration, and technical growth across software
                engineering, cybersecurity, cloud computing, and artificial intelligence.
              </PageSubtitle>
            </HeroLeft>

            <HeroRight
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.42, delay: 0.14 }}
            >
              <HeroStatsRow>
                <StatBlock>
                  <StatNumber>{certificatesData.length}</StatNumber>
                  <StatLabel>Selected</StatLabel>
                </StatBlock>
                <StatSeparator aria-hidden="true" />
                <StatBlock>
                  <StatNumber>{issuerCount}</StatNumber>
                  <StatLabel>Issuers</StatLabel>
                </StatBlock>
                <StatSeparator aria-hidden="true" />
                <StatBlock>
                  <StatNumber>{domainCount}</StatNumber>
                  <StatLabel>Domains</StatLabel>
                </StatBlock>
              </HeroStatsRow>
            </HeroRight>
          </HeroRow>

          <FilterBar
            role="group"
            aria-label="Filter credentials by domain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.18 }}
          >
            {CERTIFICATE_CATEGORIES.map(category => (
              <FilterTab
                key={category}
                type="button"
                $active={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
              >
                {category}
                <FilterCount $active={selectedCategory === category}>
                  [{String(categoryCounts[category]).padStart(2, '0')}]
                </FilterCount>
              </FilterTab>
            ))}
          </FilterBar>

          <section aria-labelledby="credentials-collection-heading">
            <SectionHeading
              label="Archive"
              title={<span id="credentials-collection-heading">Selected Credentials</span>}
              aside={`${filteredCertificates.length} item${filteredCertificates.length !== 1 ? 's' : ''}`}
            />

            <AnimatePresence mode="wait">
              <m.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <CertGrid>
                  {filteredCertificates.map((cert, index) => {
                    const safeVerifyUrl = isSafeVerificationUrl(cert.verificationUrl)
                      ? cert.verificationUrl
                      : null;

                    return (
                      <CertCard
                        key={cert.id}
                        $tierOne={cert.tier === 1}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.28, delay: index * 0.04 }}
                      >
                        <CertPreviewButton
                          type="button"
                          onClick={() => setActiveCertificate(cert)}
                          aria-label={`View ${cert.issuer} ${cert.title} certificate`}
                        >
                          <img
                            src={cert.previewUrl}
                            alt={`${cert.issuer} — ${cert.title} preview`}
                            width={cert.width}
                            height={cert.height}
                            loading={index < 2 ? 'eager' : 'lazy'}
                            decoding="async"
                          />
                        </CertPreviewButton>

                        <CertBody>
                          <CertTopMeta>
                            <CertTypeTag>{cert.achievementType}</CertTypeTag>
                            {cert.date && <CertMetaRight>{cert.date}</CertMetaRight>}
                          </CertTopMeta>

                          <IssuerRow>
                            <IssuerBadge aria-hidden="true">
                              <IssuerLogo issuer={cert.issuerKey} size={15} />
                            </IssuerBadge>
                            <IssuerText>
                              <IssuerTitle>{cert.issuer}</IssuerTitle>
                              {cert.issuerNote && <IssuerSub>{cert.issuerNote}</IssuerSub>}
                            </IssuerText>
                          </IssuerRow>

                          <CertTitle>{cert.title}</CertTitle>
                          <CertDescription>{cert.description}</CertDescription>
                          <TopicLine>{cert.topics.join(' · ')}</TopicLine>

                          <CertActions>
                            <ViewCertButton
                              type="button"
                              onClick={() => setActiveCertificate(cert)}
                              aria-label={`View Certificate: ${cert.issuer} — ${cert.title}`}
                            >
                              View Certificate <ArrowRightSVG size={14} />
                            </ViewCertButton>

                            {safeVerifyUrl && (
                              <VerifyLink
                                href={safeVerifyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Verify ${cert.title} credential externally`}
                              >
                                Verify <ExternalSVG size={13} />
                              </VerifyLink>
                            )}
                          </CertActions>
                        </CertBody>
                      </CertCard>
                    );
                  })}
                </CertGrid>
              </m.div>
            </AnimatePresence>
          </section>
        </Container>
      </PageWrapper>

      <CertificateViewerModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </>
  );
};

export default Certifications;
