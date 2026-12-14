using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;

public static class LabScene
{
    [MenuItem("HCT Lab/Create Hoist Scene")]
    private static void CreateScene()
    {
        if (!EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo())
            return;

        var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene);
        var root = new GameObject("Construction Site").transform;
        var concrete = Surface("Concrete", new Color(.64f, .66f, .65f));
        var steel = Surface("Steel", new Color(.16f, .27f, .27f));
        var orange = Surface("Hoist Orange", new Color(1f, .43f, .08f));

        Box(root, "Ground", new Vector3(0,-.37f,0), new Vector3(13,.28f,10), steel);
        for (int i = 0; i < 3; i++)
        {
            float y = 3 * i;
            Box(root, "Floor " + (i + 1), new Vector3(0, y-.11f, 0), new Vector3(8,.22f,4), concrete);
            if (i == 2) continue;
            foreach (float x in new float[] {-3.5f, 0f, 3.5f})
                foreach (float z in new float[] {-1.6f, 1.6f})
                    Box(root, "Column", new Vector3(x, y+1.5f, z), new Vector3(.32f,3f,.32f), concrete);
        }

        var cage = new GameObject("Hoist").transform;
        cage.SetParent(root, false);
        cage.localPosition = new Vector3(1.5f, 0, 2.85f);
        Box(cage, "Deck", new Vector3(0,.08f,0), new Vector3(1.8f,.16f,1.4f), orange);
        Box(cage, "Roof", new Vector3(0,1.8f,0), new Vector3(1.8f,.12f,1.4f), orange);
        foreach (float x in new float[]{-.8f,.8f})
            foreach (float z in new float[]{-.6f,.6f})
                Box(cage, "Post", new Vector3(x,.9f,z), new Vector3(.09f,1.8f,.09f), orange);
        for (int i = 0; i < 7; i++)
            Box(cage, "Grille", new Vector3(-.72f+i*.24f,.85f,.62f), new Vector3(.035f,1.55f,.035f), steel);
        foreach (float x in new float[]{.42f,.72f})
            Box(root, "Mast", new Vector3(x,4,2.85f), new Vector3(.10f,8,.10f), steel);
        var lift = cage.gameObject.AddComponent<HoistController>();
        var panel = new GameObject("Floor Panel").AddComponent<FloorPanel>();
        // FINISHED_WIRING

        var camera = new GameObject("Main Camera", typeof(Camera)).GetComponent<Camera>();
        camera.tag = "MainCamera";
        camera.transform.position = new Vector3(12, 10, 17);
        camera.transform.LookAt(new Vector3(0, 3, .5f));
        camera.orthographic = true;
        camera.orthographicSize = 6.5f;
        camera.clearFlags = CameraClearFlags.SolidColor;
        camera.backgroundColor = new Color(.13f,.18f,.18f);
        var light = new GameObject("Sun").AddComponent<Light>();
        light.type = LightType.Directional;
        light.intensity = 1.25f;
        light.transform.rotation = Quaternion.Euler(50, -28, 0);
        RenderSettings.ambientLight = new Color(.5f,.5f,.5f);

        string path = AssetDatabase.GenerateUniqueAssetPath("Assets/HoistLab.unity");
        EditorSceneManager.SaveScene(scene, path);
        Selection.activeGameObject = cage.gameObject;
        if (SceneView.lastActiveSceneView != null)
            SceneView.lastActiveSceneView.FrameSelected();
    }

    private static Material Surface(string name, Color color)
    {
        string path = "Assets/" + name.Replace(" ", "") + ".mat";
        var mat = AssetDatabase.LoadAssetAtPath<Material>(path);
        if (mat != null) return mat;
        mat = new Material(Shader.Find("Standard")) { color = color };
        AssetDatabase.CreateAsset(mat, path);
        return mat;
    }

    private static void Box(Transform parent, string name, Vector3 position, Vector3 size, Material mat)
    {
        var obj = GameObject.CreatePrimitive(PrimitiveType.Cube);
        obj.name = name;
        obj.transform.SetParent(parent, false);
        obj.transform.localPosition = position;
        obj.transform.localScale = size;
        obj.GetComponent<Renderer>().sharedMaterial = mat;
    }
}
