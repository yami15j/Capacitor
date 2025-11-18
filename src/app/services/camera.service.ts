import { Injectable } from '@angular/core';
import { Camera } from '@capacitor/camera';
import { CameraPhoto, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({  
    providedIn: 'root',
})
export class CameraService {
    async takePhoto(): Promise<CameraPhoto> {   
        const photo = await Camera.getPhoto({
            resultType: CameraResultType.Uri,
            source: CameraSource.Camera,
            quality: 100,   
        });
        return photo;
    }
}