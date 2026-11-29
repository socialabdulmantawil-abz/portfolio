import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { education } from "@/lib/education";
import { experience } from "@/lib/experience";
import { profile, socialProfiles } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { skillGroups } from "@/lib/skills";

const styles = StyleSheet.create({
  page: {
    paddingTop: 38,
    paddingHorizontal: 42,
    paddingBottom: 42,
    color: "#142136",
    fontFamily: "Helvetica",
    fontSize: 9,
    lineHeight: 1.4,
  },
  header: {
    borderBottomWidth: 2,
    borderBottomColor: "#347D74",
    paddingBottom: 12,
    marginBottom: 12,
  },
  name: {
    color: "#142136",
    fontFamily: "Helvetica-Bold",
    fontSize: 25,
    lineHeight: 1.1,
  },
  role: {
    color: "#347D74",
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    marginTop: 4,
  },
  contact: {
    color: "#5C6B7D",
    fontSize: 8,
    marginTop: 5,
  },
  link: {
    color: "#28685F",
    textDecoration: "none",
  },
  section: {
    marginTop: 11,
  },
  sectionTitle: {
    borderBottomWidth: 0.7,
    borderBottomColor: "#D4DDE7",
    color: "#28685F",
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    marginBottom: 5,
    paddingBottom: 3,
    textTransform: "uppercase",
  },
  body: {
    color: "#35445A",
    fontSize: 8.5,
  },
  skillRow: {
    flexDirection: "row",
    marginBottom: 3,
  },
  skillCategory: {
    color: "#142136",
    fontFamily: "Helvetica-Bold",
    width: 116,
  },
  skillList: {
    color: "#35445A",
    flex: 1,
  },
  entry: {
    marginBottom: 7,
  },
  entryHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 1,
  },
  entryTitle: {
    color: "#142136",
    fontFamily: "Helvetica-Bold",
    flex: 1,
  },
  period: {
    color: "#5C6B7D",
    fontSize: 8,
    marginLeft: 8,
  },
  organization: {
    color: "#5C6B7D",
    fontSize: 8,
    marginBottom: 2,
  },
  detail: {
    color: "#35445A",
    fontSize: 8,
    marginLeft: 8,
  },
  projectCategory: {
    color: "#5C6B7D",
    fontSize: 7,
    marginBottom: 1,
    textTransform: "uppercase",
  },
  projectDescription: {
    color: "#35445A",
    fontSize: 8,
  },
  technologies: {
    color: "#28685F",
    fontSize: 7.5,
    marginTop: 1,
  },
});

export function ResumeDocument() {
  return (
    <Document
      author={profile.name}
      subject={profile.role}
      title={`${profile.name} - Resume`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.role}>{profile.role}</Text>
          {socialProfiles.map((social) => (
            <Text key={social.label} style={styles.contact}>
              {social.label}:{" "}
              <Link src={social.href} style={styles.link}>
                {social.href.replace(/^https?:\/\//, "")}
              </Link>
            </Text>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Professional Summary</Text>
          <Text style={styles.body}>{profile.summary}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Technical Skills</Text>
          {skillGroups.map((group) => (
            <View key={group.category} style={styles.skillRow}>
              <Text style={styles.skillCategory}>{group.category}</Text>
              <Text style={styles.skillList}>{group.skills.join(", ")}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Projects</Text>
          {projects.map((project) => (
            <View key={project.slug} style={styles.entry} wrap={false}>
              <Text style={styles.projectCategory}>{project.category}</Text>
              <Text style={styles.entryTitle}>{project.name}</Text>
              <Text style={styles.projectDescription}>
                {project.description}
              </Text>
              <Text style={styles.technologies}>
                Technologies: {project.technologies.join(", ")}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experience</Text>
          {experience.map((entry) => (
            <View
              key={`${entry.title}-${entry.organization}`}
              style={styles.entry}
              wrap={false}
            >
              <View style={styles.entryHeading}>
                <Text style={styles.entryTitle}>{entry.title}</Text>
                <Text style={styles.period}>{entry.period}</Text>
              </View>
              <Text style={styles.organization}>{entry.organization}</Text>
              {entry.details?.map((detail) => (
                <Text key={detail} style={styles.detail}>
                  - {detail}
                </Text>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {education.map((entry) => (
            <View
              key={`${entry.title}-${entry.period}`}
              style={styles.entry}
              wrap={false}
            >
              <View style={styles.entryHeading}>
                <Text style={styles.entryTitle}>{entry.title}</Text>
                <Text style={styles.period}>{entry.period}</Text>
              </View>
              {entry.organization && (
                <Text style={styles.organization}>{entry.organization}</Text>
              )}
              {entry.organizationDetail && (
                <Text style={styles.organization}>
                  {entry.organizationDetail}
                </Text>
              )}
              {entry.location && (
                <Text style={styles.organization}>{entry.location}</Text>
              )}
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
