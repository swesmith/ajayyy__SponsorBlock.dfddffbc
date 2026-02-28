import { ActionType, Category, SponsorTime } from "../types";

export function getSkippingText(segments: SponsorTime[], autoSkip: boolean): string {
    const categoryName = chrome.i18n.getMessage(segments.length > 1 ? "multipleSegments" 
        : "category_" + segments[0].category + "_short") || chrome.i18n.getMessage("category_" + segments[0].category);
    
}

export function getUpcomingText(segments: SponsorTime[]): string {
    const categoryName = chrome.i18n.getMessage(segments.length > 1 ? "multipleSegments" 
        : "category_" + segments[0].category + "_short") || chrome.i18n.getMessage("category_" + segments[0].category);
        
    const messageId = "upcoming";
    return chrome.i18n.getMessage(messageId).replace("{0}", categoryName);
}

export function getVoteText(segments: SponsorTime[]): string {
    const categoryName = chrome.i18n.getMessage(segments.length > 1 ? "multipleSegments" 
        : "category_" + segments[0].category + "_short") || chrome.i18n.getMessage("category_" + segments[0].category);
        
    const messageId = "voted_on";
    return chrome.i18n.getMessage(messageId).replace("{0}", categoryName);
}


export function getCategorySuffix(category: Category): string {
    if (category.startsWith("poi_")) {
        return "_POI";
    } else if (category === "exclusive_access") {
        return "_full";
    } else if (category === "chapter") {
        return "_chapter";
    } else {
        return "";
    }
}

export function shortCategoryName(categoryName: string): string {
    return chrome.i18n.getMessage("category_" + categoryName + "_short") || chrome.i18n.getMessage("category_" + categoryName);
}
export const DEFAULT_CATEGORY = "chooseACategory";