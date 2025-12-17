class AnalyticsService {
    constructor() {
        this.events = [];
    }
    track(event) {
        this.events.push(Object.assign(Object.assign({}, event), { data: Object.assign(Object.assign({}, event.data), { timestamp: new Date().toISOString() }) }));
        // In a real app, you'd send this to your analytics service
        console.log('Analytics Event:', event);
        // Example: Send to Google Analytics, Mixpanel, etc.
        // gtag('event', event.type, event.data);
    }
    getEvents() {
        return this.events;
    }
}
export const analytics = new AnalyticsService();
