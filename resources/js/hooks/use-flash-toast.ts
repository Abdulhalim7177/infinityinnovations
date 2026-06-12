import { router } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';

interface FlashProps {
    success?: string;
    error?: string;
    info?: string;
    warning?: string;
    [key: string]: any;
}

export function useFlashToast(): void {
    useEffect(() => {
        const handleFlash = (flash?: FlashProps) => {
            if (!flash) return;
            
            if (flash.success) toast.success(flash.success);
            if (flash.error) toast.error(flash.error);
            if (flash.info) toast.info(flash.info);
            if (flash.warning) toast.warning(flash.warning);
        };

        // Check initial load
        if (typeof window !== 'undefined') {
            const initialPage = router.page;
            if (initialPage?.props?.flash) {
                handleFlash(initialPage.props.flash as FlashProps);
            }
        }

        return router.on('success', (event) => {
            const flash = event.detail.page.props.flash as FlashProps | undefined;
            handleFlash(flash);
        });
    }, []);
}
