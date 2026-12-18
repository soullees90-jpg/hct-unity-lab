using UnityEngine;

namespace Hct.G1
{
    // Teaching geometry only. Poses represent discrete observation locations.
    public sealed class G1View
    {
        readonly Transform root, body, post;
        readonly Transform[] samples = new Transform[3];
        readonly Renderer[] lamps = new Renderer[3];
        readonly LineRenderer ray;
        readonly Color steel = new Color(0.18f,0.24f,0.32f);
        readonly Color silver = new Color(0.86f,0.9f,0.96f);
        readonly Color dark = new Color(0.05f,0.08f,0.12f);
        readonly Color green = new Color(0.02f,0.77f,0.45f);

        Transform Part(Transform parent,string title,Vector3 pos,Vector3 size,Color color,PrimitiveType kind=PrimitiveType.Cube)
        {
            var obj=GameObject.CreatePrimitive(kind);
            obj.name=title;
            obj.transform.SetParent(parent,false);
            obj.transform.localPosition=pos;
            obj.transform.localScale=size;
            obj.GetComponent<Collider>().enabled=false;
            obj.GetComponent<Renderer>().material.color=color;
            return obj.transform;
        }

        public G1View(Transform parent)
        {
            root=parent;
            Part(root,"Deck",new Vector3(0,-.06f,.7f),new Vector3(3.8f,.12f,3.1f),new Color(.65f,.7f,.78f));
            for (int i=0;i<3;i++)
            {
                float x=.8f*(i-1);
                Part(root,"Station "+(i+1),new Vector3(x,.005f,0),new Vector3(.52f,.01f,.45f),steel);
                for(int j=-2;j<=2;j++)
                {
                    Transform rod=Part(root,"Bar",new Vector3(x+j*.15f,.92f,1.6f),new Vector3(.021f,.92f,.021f),steel,PrimitiveType.Cylinder);
                    if(j==1)samples[i]=rod;
                }
                lamps[i]=Part(root,"Saved",new Vector3(x,1.88f,1.6f),new Vector3(.40f,.07f,.07f),steel).GetComponent<Renderer>();
                var label=new GameObject("Zone label");
                label.transform.SetParent(root,false);
                label.transform.localPosition=new Vector3(x,2.06f,1.6f);
                var t=label.AddComponent<TextMesh>();
                t.anchor=TextAnchor.MiddleCenter;
                t.characterSize=.025f; t.fontSize=70; t.color=dark;
                t.text=((char)('A'+i)).ToString();
            }
            for(int j=1;j<10;j++)Part(root,"Tie",new Vector3(0,j*.18f,1.625f),new Vector3(2.65f,.018f,.018f),steel);
            post=Part(root,"Occluder",new Vector3(0,.87f,1.2f),new Vector3(.14f,1.74f,.06f),new Color(1f,.5f,.08f));
            body=new GameObject("G1 schematic").transform;
            body.SetParent(root,false);
            Part(body,"Hip",new Vector3(0,.64f,0),new Vector3(.26f,.16f,.18f),dark);
            Part(body,"Core",new Vector3(0,.80f,0),new Vector3(.235f,.20f,.17f),steel);
            Part(body,"Torso",new Vector3(0,.97f,0),new Vector3(.31f,.32f,.19f),silver);
            Part(body,"Neck",new Vector3(0,1.15f,0),new Vector3(.10f,.08f,.10f),dark);
            Part(body,"Head",new Vector3(0,1.235f,0),new Vector3(.18f,.17f,.18f),silver,PrimitiveType.Sphere);
            Part(body,"Visor",new Vector3(0,1.225f,.065f),new Vector3(.17f,.115f,.09f),dark,PrimitiveType.Sphere);
            for(int side=-1;side<=1;side+=2)
            {
                Part(body,"Foot",new Vector3(.10f*side,.05f,.04f),new Vector3(.12f,.08f,.225f),dark);
                Part(body,"Shin",new Vector3(.10f*side,.207f,0),new Vector3(.10f,.24f,.11f),silver);
                Part(body,"Knee",new Vector3(.10f*side,.342f,0),Vector3.one*.117f,dark,PrimitiveType.Sphere);
                Part(body,"Thigh",new Vector3(.10f*side,.49f,0),new Vector3(.127f,.24f,.135f),silver);
                Part(body,"Shoulder",new Vector3(.178f*side,1.05f,0),Vector3.one*.11f,dark,PrimitiveType.Sphere);
                Part(body,"Arm",new Vector3(.20f*side,.93f,0),new Vector3(.082f,.20f,.09f),silver);
                Part(body,"Elbow",new Vector3(.20f*side,.81f,0),Vector3.one*.09f,dark,PrimitiveType.Sphere);
                Part(body,"Forearm",new Vector3(.20f*side,.70f,.03f),new Vector3(.073f,.19f,.085f),silver).localEulerAngles=new Vector3(-15,0,0);
                Part(body,"Hand",new Vector3(.20f*side,.565f,.06f),new Vector3(.07f,.095f,.08f),dark);
            }
            ray=new GameObject("Sight line").AddComponent<LineRenderer>();
            ray.transform.SetParent(root,false);
            ray.useWorldSpace=false; ray.positionCount=2;
            ray.material=new Material(Shader.Find("Sprites/Default"));
            ray.startWidth=.012f;ray.endWidth=.022f;
        }

        public void Sync(G1Task task)
        {
            body.localPosition=new Vector3((task.Lane-1)*.8f,0,0);
            body.localRotation=Quaternion.Euler(0,(task.Yaw-1)*26.56505f,0);
            post.localPosition=new Vector3((task.Barrier-1)*.2f,.87f,1.2f);
            for(int i=0;i<3;i++)
            {
                samples[i].localPosition=new Vector3((i-1)*.8f+task.Spacing[i]*.001f,.92f,1.6f);
                lamps[i].material.color=task.Seen(i)?green:steel;
            }
            Vector3 a=body.localPosition+Vector3.up*1.225f;
            Vector3 b=new Vector3((task.Target-1)*.8f,a.y,1.6f);
            ray.SetPosition(0,a);
            ray.SetPosition(1,task.Blocked ? Vector3.Lerp(a,b,.75f) : b);
            ray.startColor=ray.endColor=task.Blocked ? Color.red : Color.cyan;
        }
    }
}
