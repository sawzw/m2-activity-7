import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CameraView } from 'expo-camera';
import { GLView } from 'expo-gl';
import * as THREE from 'three';
import CameraGate from './components/CameraGate';
import { setupScene } from './lib/setupScene';
import { makeReticle } from './lib/reticle';
import { loadModel } from './lib/loadModel';

export default function App() {
  const sceneRef = useRef(null);
  const sizeRef = useRef({ width: 1, height: 1 });
  const [count, setCount] = useState(0);

  useEffect(() => () => sceneRef.current?.stop(), []);

  const onContextCreate = (gl) => {
    const parts = setupScene(gl);
    const reticle = makeReticle();
    reticle.visible = false; // hidden until a tap lands on the floor
    parts.scene.add(reticle);
    sceneRef.current = { ...parts, reticle };
    loadModel().catch((error) => console.warn('Could not preload the sculpture:', error));
  };

  const onTap = async (event) => {
    const parts = sceneRef.current;
    if (!parts) return;
    const { locationX, locationY } = event.nativeEvent; // pixels from the top-left of this view
    const { width, height } = sizeRef.current;

    // TODO 2: Find where the tap lands on the floor.
    //
    // Outcome: the tap position becomes a ray out of the camera; the point where it meets the floor
    //          is found, the reticle moves there and shows. A tap that misses the floor does nothing.
    // Verify:  tap the floor at three places: the ring jumps to each one. Tap the sky: nothing happens.
    // Reflect (in your Notes doc): what did Activity 06 give you that you reused here?
    //
    // Your code below ↓

    const pointer = new THREE.Vector2(
      (locationX / width) * 2 - 1,
      -(locationY / height) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(pointer, parts.camera);
    const hit = raycaster.intersectObject(parts.floor)[0];
    if (!hit) return;
    parts.reticle.position.set(hit.point.x, 0.01, hit.point.z);
    parts.reticle.visible = true;

    // TODO 3: Put a sculpture where the tap landed, without touching the first one.
    //
    // Outcome: every tap adds one more sculpture standing on the floor at that point (not floating,
    //          not sunk). The model is read from the file only once, and earlier sculptures never move.
    // Verify:  three taps leave three sculptures on screen and the first is still where you put it.
    // Reflect (in your Notes doc): what do two copies share, and what does each own?
    //
    // Your code below ↓

    try {
      const model = await loadModel();
      const sculpture = model.clone(true);
      // Put the lowest point of the model on y=0, even if its authored origin is offset.
      sculpture.updateMatrixWorld(true);
      const bounds = new THREE.Box3().setFromObject(sculpture);
      sculpture.position.set(hit.point.x, -bounds.min.y, hit.point.z);
      sculpture.userData.placedByUser = true;
      parts.scene.add(sculpture);
      console.log('Newest sculpture placedByUser:', sculpture.userData.placedByUser);
      setCount((n) => n + 1);
    } catch (error) {
      console.warn('Could not load the sculpture:', error);
    }

    // TODO 4: Mark each placed sculpture so a later activity can select it.
    //
    // Outcome: every sculpture you place carries a flag saying it was placed by the user; the
    //          reticle, the lights and the floor do not.
    // Verify:  console.log the flag of the newest sculpture: true. The floor's flag is undefined.
    // Reflect (in your Notes doc): why store the flag on the object itself rather than in a separate list?
    //
    // Your code below ↓

    // The flag is assigned to each sculpture above. Scene helpers and the reticle stay unmarked.

    // Provided: call setCount((n) => n + 1) after each sculpture you add, to update the on-screen count.
  };

  return (
    <CameraGate>
      <View
        style={StyleSheet.absoluteFill}
        onLayout={(e) => (sizeRef.current = e.nativeEvent.layout)}
        onStartShouldSetResponder={() => true}
        onResponderGrant={onTap}
      >
        <CameraView style={StyleSheet.absoluteFill} facing="back" />
        <GLView style={StyleSheet.absoluteFill} onContextCreate={onContextCreate} />
        <View style={styles.hud} pointerEvents="none">
          <Text style={styles.hudText}>{count === 0 ? 'Tap the floor to place a sculpture' : `${count} placed`}</Text>
        </View>
      </View>
    </CameraGate>
  );
}

const styles = StyleSheet.create({
  hud: { position: 'absolute', bottom: 60, left: 0, right: 0, alignItems: 'center' },
  hudText: { color: '#fff', backgroundColor: 'rgba(0,0,0,0.55)', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, fontSize: 16 },
});
