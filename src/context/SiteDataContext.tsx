import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  getAwards,
  getClients,
  getCmsPages,
  getHeroSlides,
  getJobs,
  getMilestones,
  getNetworkLocations,
  getNewsArticles,
  getProductCategories,
  getProducts,
  getSiteSettings,
  getTeamMembers,
} from '../services/cmsService';
import {
  SEED_AWARDS,
  SEED_CLIENTS,
  SEED_HERO_SLIDES,
  SEED_JOBS,
  SEED_MILESTONES,
  SEED_NETWORK,
  SEED_NEWS,
  SEED_PAGES,
  SEED_PRODUCT_CATEGORIES,
  SEED_PRODUCTS,
  SEED_SITE_SETTINGS,
  SEED_TEAM,
} from '../data/seedData';
import type {
  AwardItem,
  ClientItem,
  CmsPage,
  HeroSlide,
  JobOpening,
  Milestone,
  NetworkLocation,
  NewsArticle,
  Product,
  ProductCategory,
  SiteSettings,
  TeamMember,
} from '../types/cms';

interface SiteDataContextValue {
  settings: SiteSettings;
  heroSlides: HeroSlide[];
  pages: CmsPage[];
  categories: ProductCategory[];
  products: Product[];
  milestones: Milestone[];
  team: TeamMember[];
  clients: ClientItem[];
  network: NetworkLocation[];
  news: NewsArticle[];
  awards: AwardItem[];
  jobs: JobOpening[];
  loading: boolean;
  refreshSiteData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | undefined>(undefined);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings>(SEED_SITE_SETTINGS);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(SEED_HERO_SLIDES);
  const [pages, setPages] = useState<CmsPage[]>(SEED_PAGES);
  const [categories, setCategories] = useState<ProductCategory[]>(SEED_PRODUCT_CATEGORIES);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [milestones, setMilestones] = useState<Milestone[]>(SEED_MILESTONES);
  const [team, setTeam] = useState<TeamMember[]>(SEED_TEAM);
  const [clients, setClients] = useState<ClientItem[]>(SEED_CLIENTS);
  const [network, setNetwork] = useState<NetworkLocation[]>(SEED_NETWORK);
  const [news, setNews] = useState<NewsArticle[]>(SEED_NEWS);
  const [awards, setAwards] = useState<AwardItem[]>(SEED_AWARDS);
  const [jobs, setJobs] = useState<JobOpening[]>(SEED_JOBS);
  const [loading, setLoading] = useState(true);

  const refreshSiteData = useCallback(async () => {
    setLoading(true);
    try {
      const [
        siteSettings,
        slidesData,
        pagesData,
        categoriesData,
        productsData,
        milestonesData,
        teamData,
        clientsData,
        networkData,
        newsData,
        awardsData,
        jobsData,
      ] = await Promise.all([
        getSiteSettings(),
        getHeroSlides(true),
        getCmsPages(true),
        getProductCategories(true),
        getProducts(true),
        getMilestones(true),
        getTeamMembers(true),
        getClients(true),
        getNetworkLocations(true),
        getNewsArticles(true),
        getAwards(true),
        getJobs(true),
      ]);

      setSettings(siteSettings);
      setHeroSlides(slidesData);
      setPages(pagesData);
      setCategories(categoriesData);
      setProducts(productsData);
      setMilestones(milestonesData);
      setTeam(teamData);
      setClients(clientsData);
      setNetwork(networkData);
      setNews(newsData);
      setAwards(awardsData);
      setJobs(jobsData);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteDataContext.Provider
      value={{
        settings,
        heroSlides,
        pages,
        categories,
        products,
        milestones,
        team,
        clients,
        network,
        news,
        awards,
        jobs,
        loading,
        refreshSiteData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used within SiteDataProvider');
  return ctx;
}
